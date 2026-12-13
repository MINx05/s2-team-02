import { useMemo } from "react";
import { useSubscription } from "../../hooks/useSubscription.js";
import { subscribeToVendorOrders } from "../../services/orders.js";
import { summarizeOrders } from "./insights.js";

function VendorInsights({ vendorId }) {
  const {
    data: orders,
    loading,
    error,
  } = useSubscription(subscribeToVendorOrders, [vendorId], []);

  const { bestSellers, busyHours } = useMemo(
    () => summarizeOrders(orders),
    [orders],
  );

  if (loading) {
    return (
      <p className="muted" role="status">
        Loading vendor insights...
      </p>
    );
  }

  if (error) {
    return (
      <p className="field-error" role="alert">
        Could not load vendor insights: {error}
      </p>
    );
  }

  return (
    <section className="card">
      <h3>Vendor insights</h3>
      <p className="muted">
        Based on saved orders for this shop. Times use the device's local
        timezone.
      </p>

      <h4>Best sellers</h4>
      {bestSellers.length === 0 ? (
        <p className="muted">No item sales to show yet.</p>
      ) : (
        <ol className="cart-list">
          {bestSellers.map((item) => (
            <li className="cart-line" key={item.id}>
              <span>{item.name}</span>
              <span>{item.quantity} sold</span>
            </li>
          ))}
        </ol>
      )}

      <h4>Busy hours</h4>
      {busyHours.length === 0 ? (
        <p className="muted">No order times to show yet.</p>
      ) : (
        <ul className="cart-list">
          {busyHours.map(({ hour, label, orderCount }) => (
            <li className="cart-line" key={hour}>
              <span>{label}</span>
              <span>{orderCount} orders</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default VendorInsights;
