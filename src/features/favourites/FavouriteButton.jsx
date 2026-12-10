// Feature: Favourites · owner 2419127
import { useFavourites } from "./useFavourites.js";

export default function FavouriteButton({ shopId, item }) {
  const { isFavourite, toggleFavourite, signedIn } = useFavourites();
  if (!signedIn || !shopId) return null; // only logged-in users can save

  const fav = isFavourite(shopId, item.id);
  return (
    <button
      className="btn"
      onClick={() => toggleFavourite(shopId, item)}
      aria-label={fav ? "Remove from favourites" : "Add to favourites"}
    >
      {fav ? "♥ Saved" : "♡ Save"}
    </button>
  );
}
