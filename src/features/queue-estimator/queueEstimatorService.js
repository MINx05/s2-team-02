// Feature: Queue Estimator · owner 2411193
// Lets students estimate shop waiting times before ordering.

// Default preparation time for each shop
export const DEFAULT_PREP_MINUTES = 12;

import { db } from "../../firebase.js";
import {
  doc,
  onSnapshot,
  collection,
  query,
  where,
} from "firebase/firestore";

// Listen for a shop's preparation time
export function subscribeToPrepMinutes(shopId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", shopId),
    (snapshot) => {
      const prepMinutes = snapshot.exists()
        ? snapshot.data().prepMinutes ?? DEFAULT_PREP_MINUTES
        : DEFAULT_PREP_MINUTES;

      onData(prepMinutes);
    },
    onError,
  );
}

// Listen for open orders belonging to a shop
export function subscribeToOpenOrders(shopId, onData, onError) {
  const ordersQuery = query(
    collection(db, "orders"),
    where("vendorId", "==", shopId),
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const openOrders = snapshot.docs
        .map((document) => ({
          id: document.id,
          ...document.data(),
        }))
        .filter((order) => order.status !== "Collected");

      onData(openOrders);
    },
    onError,
  );
}