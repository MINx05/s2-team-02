
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useSubscription } from "../hooks/useSubscription.js";
import { useEffect, useState } from "react";
import {
  subscribeToMyVendor,
  setVendorOpen,
  setVendorPrepMinutes,
} from "../services/vendors.js";
import VendorOrders from "../components/VendorOrders.jsx";
import MenuManager from "../components/MenuManager.jsx";
import { Loading } from "../components/Status.jsx";
import { VendorReviews } from "../features/rating-review/index.js";
// Feature: Opening Hours and Sold Out — vendor hours editor
import { VendorHoursEditor } from "../features/opening-hours-and-sold-out/index.js";
// 2415531 - Feature: Vendor Insights
import { VendorInsights } from "../features/vendor-insights/index.js";

function DashboardPage() {
  const { user } = useAuth();
  const { data: vendor, loading } = useSubscription(subscribeToMyVendor, [
    user?.uid,
  ]);

  const [prepMinutes, setPrepMinutes] = useState(12);
  const [savingPrepTime, setSavingPrepTime] = useState(false);
  const [prepMessage, setPrepMessage] = useState("");

  useEffect(() => {
    if (vendor) {
      setPrepMinutes(vendor.prepMinutes ?? 12);
      setPrepMessage("");
    }
  }, [vendor?.id, vendor?.prepMinutes]);

  async function handleSavePrepTime() {
    const minutes = Number(prepMinutes);

    if (!Number.isInteger(minutes) || minutes <= 0) {
      setPrepMessage("Please enter a valid positive whole number.");
      return;
    }

    try {
      setSavingPrepTime(true);
      setPrepMessage("");

      await setVendorPrepMinutes(vendor.id, minutes);

      setPrepMessage("Preparation time updated successfully!");
    } catch (error) {
      console.error("Failed to update preparation time:", error);
      setPrepMessage("Unable to save preparation time. Please try again.");
    } finally {
      setSavingPrepTime(false);
    }
  }

  if (loading) return <Loading />;

  if (!vendor)
    return (
      <p className="muted">
        You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.
      </p>
    );

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>

      {/* Dashboard settings */}
      <div className="dashboard-settings-grid">
        {/* Shop Status */}
        <div className="dashboard-open-setting">
          <h3>Shop Status</h3>
          <label>
            <input
              type="checkbox"
              checked={vendor.isOpen}
              onChange={(e) => setVendorOpen(vendor.id, e.target.checked)}
            />{" "}
            Open now
          </label>
        </div>

        {/* Feature: Queue Estimator · owner 2411193 */}
        <div className="prep-time-card">
          <div className="prep-time-info">
            <h3>Preparation Time</h3>
            <p>Set the estimated time needed to prepare one order.</p>
          </div>

          <label htmlFor="prep-time-input">
            Preparation time (minutes)
          </label>

          <div className="prep-time-controls">
            <input
              id="prep-time-input"
              className="prep-time-input"
              type="number"
              min="1"
              step="1"
              value={prepMinutes}
              onChange={(e) => {
                setPrepMinutes(e.target.value);
                setPrepMessage("");
              }}
            />

            <button
              type="button"
              className="prep-time-save-button"
              onClick={handleSavePrepTime}
              disabled={savingPrepTime}
            >
              {savingPrepTime ? "Saving..." : "Save Changes"}
            </button>
          </div>

          {prepMessage && (
            <p className="prep-time-message" role="status">
              {prepMessage}
            </p>
          )}
        </div>
      </div>

      <VendorOrders vendorId={vendor.id} />

      {/* 2415531 - Feature: Vendor Insights */}
      <VendorInsights vendorId={vendor.id} />

      {/* Feature: Opening Hours and Sold Out — vendor sets opening hours */}
      <VendorHoursEditor vendor={vendor} />

      <VendorReviews vendorId={vendor.id} canReply />
      <MenuManager vendorId={vendor.id} />
    </section>
  );
}

export default DashboardPage;
