// Feature: Opening Hours and Sold Out · owner 2413929
// Vendor dashboard component for setting opening and closing hours.

import { useState } from "react";
import { updateVendorHours } from "./hours-service.js";
import { effectiveOpen, isWithinHours } from "./hours-utils.js";
import { useLiveClock } from "./useNow.js";

function VendorHoursEditor({ vendor }) {
  const [openTime, setOpenTime] = useState(vendor.openTime ?? "08:00");
  const [closeTime, setCloseTime] = useState(vendor.closeTime ?? "22:00");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const now = useLiveClock();

  const isOpenNow = effectiveOpen(vendor, now);
  const hoursOk = isWithinHours(vendor, now);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setSaving(true);

    try {
      await updateVendorHours(vendor.id, { openTime, closeTime });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Opening Hours Settings</h3>
      <p className="muted">
        Current status:{" "}
        <span className={isOpenNow ? "status open" : "status closed"}>
          {isOpenNow ? "Open" : "Closed"}
        </span>
        {!hoursOk && <span className="muted"> (Outside scheduled hours)</span>}
      </p>

      <label htmlFor="openTime">Opening Time</label>
      <input
        id="openTime"
        type="time"
        value={openTime}
        onChange={(e) => setOpenTime(e.target.value)}
        required
      />

      <label htmlFor="closeTime">Closing Time</label>
      <input
        id="closeTime"
        type="time"
        value={closeTime}
        onChange={(e) => setCloseTime(e.target.value)}
        required
      />

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="muted" role="status">
          ✓ Hours updated successfully
        </p>
      )}

      <button type="submit" className="btn" disabled={saving}>
        {saving ? "Saving…" : "Save Hours"}
      </button>
    </form>
  );
}

export default VendorHoursEditor;
