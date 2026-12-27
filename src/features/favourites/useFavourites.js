// Feature: Favourites · owner 2419127
// Saves a user's favourite menu items and listens to them live.
import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase.js";
import { useAuth } from "../../hooks/useAuth.js";

export function useFavourites() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fromCache, setFromCache] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) {
      setFavourites([]);
      setFromCache(false);
      setLoading(false);
      return;
    }
    const ref = collection(db, "users", uid, "favourites");
    const unsubscribe = onSnapshot(
      ref,
      { includeMetadataChanges: true },
      (snap) => {
        setFromCache(snap.metadata.fromCache);
        setFavourites(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            pending: d.metadata.hasPendingWrites, // still waiting on this phone
          })),
        );
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(err.code);
        setLoading(false);
      },
    );
    return unsubscribe; // stop listening when the component unmounts
  }, [uid]);

  const favId = (shopId, itemId) => `${shopId}_${itemId}`;

  const isFavourite = (shopId, itemId) =>
    favourites.some((f) => f.id === favId(shopId, itemId));

  // No await: offline, the list updates at once from the local cache and the
  // write is sent when the phone reconnects.
  function toggleFavourite(shopId, item) {
    if (!uid) return;
    const ref = doc(db, "users", uid, "favourites", favId(shopId, item.id));
    const write = isFavourite(shopId, item.id)
      ? deleteDoc(ref)
      : setDoc(ref, {
          shopId, // so it works on EVERY shop
          itemId: item.id,
          name: item.name,
          price: item.price,
          category: item.category ?? "",
          description: item.description ?? "",
          createdAt: serverTimestamp(),
        });
    write.catch((err) => setError(err.code)); // e.g. rejected by the rules after syncing
  }

  return {
    favourites,
    loading,
    fromCache,
    error,
    isFavourite,
    toggleFavourite,
    signedIn: !!uid,
  };
}
