// Feature: Opening Hours and Sold Out · owner 2413929
// Student component for displaying vendor live open/closed status badge.

import { effectiveOpen, isWithinHours } from "./hours-utils.js";
import { useLiveClock } from "./useNow.js";

function OpenStatusBadge({ vendor }) {
  const now = useLiveClock();
  const isOpen = effectiveOpen(vendor, now);
  const hoursOk = isWithinHours(vendor, now);

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
      <span className={isOpen ? "status open" : "status closed"}>
        {isOpen ? "Open now" : "Closed"}
      </span>
      {!hoursOk && <span className="muted">(Outside hours)</span>}
    </div>
  );
}

export default OpenStatusBadge;
