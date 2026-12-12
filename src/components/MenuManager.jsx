import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  deleteMenuItem,
} from "../services/vendors.js";
// Feature: Opening Hours and Sold Out · owner 2413929 —
// one toggle writes BOTH fields: soldOut (feature) and available (starter app)
import { setItemSoldOut } from "../features/opening-hours-and-sold-out/hours-service.js";
import { isSoldOut } from "../features/opening-hours-and-sold-out/hours-utils.js";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};
const CATEGORIES = ["Rice", "Noodles", "Drinks", "Starters", "Snacks"];

function MenuManager({ vendorId }) {
  const [category, setCategory] = useState("All");
  const { data: menu } = useSubscription(
    subscribeToMenu,
    [vendorId, category],
    [],
  );
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0))
      return setError("Name and a price above 0 are required.");

    setError("");
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      });
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => {
          const soldOut = isSoldOut(item);
          return (
            <li key={item.id} className="cart-line">
              <p className="cart-name">
                {item.name} · RM
                {Number(item.price).toFixed(2)}
                {soldOut && <span className="status closed" style={{ marginLeft: "0.5rem", fontSize: "0.75rem" }}>Sold Out</span>}
              </p>
              <label>
                <input
                  type="checkbox"
                  checked={!soldOut}
                  onChange={(e) =>
                    setItemSoldOut(vendorId, item.id, !e.target.checked)
                  }
                />{" "}
                Available
              </label>
              <button
                type="button"
                className="link danger"
                onClick={() => deleteMenuItem(vendorId, item.id)}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {["name", "description", "price", "category", "photoUrl"].map((f) =>
          f === "category" ? (
            <select
              key={f}
              name={f}
              value={values[f]}
              onChange={handleChange}
              required
            >
              <option value="">Choose a category</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          ) : (
            <input
              key={f}
              name={f}
              placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
              type={f === "price" ? "number" : "text"}
              value={values[f]}
              onChange={handleChange}
            />
          ),
        )}
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
