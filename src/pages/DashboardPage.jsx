import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useSubscription } from "../hooks/useSubscription.js";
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
      <label>
        <input
          type="checkbox"
          checked={vendor.isOpen}
          onChange={(e) => setVendorOpen(vendor.id, e.target.checked)}
        />{" "}
        Open now
      </label>
      {/* Feature: Queue Estimator · owner 2411193 */}
      <label>
        Preparation time (minutes)
        <input
          type="number"
          min="1"
          step="1"
          defaultValue={vendor.prepMinutes ?? 12}
          onBlur={(e) => {
            const minutes = Number(e.target.value);

            if (Number.isInteger(minutes) && minutes > 0) {
              setVendorPrepMinutes(vendor.id, minutes);
            }
          }}
        />
      </label>

      {/* 2415531 - Feature: Vendor Insights */}
      <VendorOrders vendorId={vendor.id} />
      <VendorInsights vendorId={vendor.id} />

      {/* Feature: Opening Hours and Sold Out — vendor sets opening hours */}
      <VendorHoursEditor vendor={vendor} />
      <VendorReviews vendorId={vendor.id} canReply />
      <MenuManager vendorId={vendor.id} />
    </section>
  );
}

export default DashboardPage;
