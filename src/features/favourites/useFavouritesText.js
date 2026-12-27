// Feature: Favourites · owner 2419127
import { useEffect, useState } from "react";

const FALLBACK = "No favourites yet. Tap ♡ Save on a menu item.";

// Loaded over HTTP, so the service worker can cache it (my route in vite.config.js)
export function useFavouritesText() {
  const [emptyMessage, setEmptyMessage] = useState(FALLBACK);

  useEffect(() => {
    fetch("/data/favourites.json")
      .then((res) => res.json())
      .then((data) => setEmptyMessage(data.emptyMessage ?? FALLBACK))
      .catch(() => setEmptyMessage(FALLBACK)); // offline and never loaded before
  }, []);

  return emptyMessage;
}
