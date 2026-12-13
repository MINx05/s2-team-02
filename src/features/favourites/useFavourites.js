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

  useEffect(() => {
    if (!uid) {
      setFavourites([]);
      setLoading(false);
      return;
    }
    const ref = collection(db, "users", uid, "favourites");
    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        setFavourites(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      },
    );
    return unsubscribe; // stop listening when the component unmounts
  }, [uid]);

  const favId = (shopId, itemId) => `${shopId}_${itemId}`;

  const isFavourite = (shopId, itemId) =>
    favourites.some((f) => f.id === favId(shopId, itemId));

  async function toggleFavourite(shopId, item) {
    if (!uid) return;
    const ref = doc(db, "users", uid, "favourites", favId(shopId, item.id));
    if (isFavourite(shopId, item.id)) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        shopId, // so it works on EVERY shop
        itemId: item.id,
        name: item.name,
        price: item.price,
        category: item.category ?? "",
        description: item.description ?? "",
        createdAt: serverTimestamp(),
      });
    }
  }

  return { favourites, loading, isFavourite, toggleFavourite, signedIn: !!uid };
}
