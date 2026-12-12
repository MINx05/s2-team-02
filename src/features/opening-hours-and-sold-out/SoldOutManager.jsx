// Feature: Opening Hours and Sold Out · owner 2413929
// Vendor dashboard component for managing menu item sold-out status.

import { useState } from "react";
import { useSubscription } from "../../hooks/useSubscription.js";
import { subscribeToMenu } from "../../services/vendors.js";
import { setItemSoldOut } from "./hours-service.js";
import { isSoldOut } from "./hours-utils.js";

function SoldOutManager({ vendorId }) {
  const [category, setCategory] = useState("All");
  const { data: menu, loading, error } = useSubscription(
    subscribeToMenu,
    [vendorId, category],
    [],
  );

  if (loading) return <p className="muted">Loading menu items…</p>;
  if (error) return <p className="field-error">Could not load menu: {error}</p>;

  return (
    <div className="card">
      <h3>Manage Sold Out Items</h3>
      <p className="muted">Toggle items as sold out to prevent student orders when out of stock.</p>
      {menu.length === 0 ? (
        <p className="muted">No menu items found.</p>
      ) : (
        <ul className="cart-list">
          {menu.map((item) => {
            const soldOut = isSoldOut(item);
            return (
              <li key={item.id} className="cart-line">
                <div>
                  <p className="cart-name">
                    {item.name} · RM {Number(item.price).toFixed(2)}
                  </p>
                  <p className="muted">{item.category}</p>
                </div>
                <label>
                  <input
                    type="checkbox"
                    checked={soldOut}
                    onChange={(e) =>
                      setItemSoldOut(vendorId, item.id, e.target.checked)
                    }
                  />{" "}
                  Sold Out
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default SoldOutManager;
