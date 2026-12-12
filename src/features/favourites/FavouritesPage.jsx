// Feature: Favourites · owner 2419127
import { Link } from "react-router";
import { useFavourites } from "./useFavourites.js";
import { useCart } from "../../hooks/useCart.js";

export default function FavouritesPage() {
  const { favourites, loading, toggleFavourite } = useFavourites();
  const { addToCart } = useCart();

  if (loading) return <p>Loading…</p>;
  if (favourites.length === 0)
    return (
      <p className="muted">No favourites yet. Tap ♡ Save on a menu item.</p>
    );

  return (
    <section>
      <h1>My favourites</h1>
      <div className="grid">
        {favourites.map((f) => (
          <article className="card" key={f.id}>
            <p className="tag">{f.category}</p>
            <h3>{f.name}</h3>
            <p className="price">RM {Number(f.price).toFixed(2)}</p>
            <Link to={`/vendor/${f.shopId}`}>Go to shop</Link>
            <button
              className="btn"
              onClick={() =>
                addToCart({
                  id: f.itemId,
                  name: f.name,
                  price: f.price,
                  category: f.category,
                  description: f.description,
                  available: true,
                })
              }
            >
              Reorder
            </button>
            <button
              className="btn"
              onClick={() => toggleFavourite(f.shopId, { id: f.itemId })}
            >
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
