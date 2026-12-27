// Feature: Favourites · owner 2419127
import { Link } from "react-router";
import { useFavourites } from "./useFavourites.js";
import { useFavouritesText } from "./useFavouritesText.js";
import { useCart } from "../../hooks/useCart.js";

export default function FavouritesPage() {
  const { favourites, loading, fromCache, error, toggleFavourite } =
    useFavourites();
  const emptyMessage = useFavouritesText();
  const { addToCart } = useCart();

  if (loading) return <p>Loading…</p>;

  return (
    <section>
      <h1>My favourites</h1>
      {fromCache && (
        <p className="cache-note">Saved copy from your last visit.</p>
      )}
      {error && (
        <p className="field-error" role="alert">
          Could not save a change ({error}).
        </p>
      )}
      {favourites.length === 0 ? (
        <p className="muted">{emptyMessage}</p>
      ) : (
        <div className="grid">
          {favourites.map((f) => (
            <article className="card" key={f.id}>
              <p className="tag">{f.category}</p>
              <h3>{f.name}</h3>
              <p className="price">RM {Number(f.price).toFixed(2)}</p>
              {f.pending && (
                <small className="pending-note">Waiting to send</small>
              )}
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
      )}
    </section>
  );
}
