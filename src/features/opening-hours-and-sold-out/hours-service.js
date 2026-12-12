// Feature: Opening Hours and Sold Out · owner 2413929
// Firestore service functions for hours and sold-out status.

import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase.js";
import { validateHours } from "./hours-utils.js";

export async function updateVendorHours(vendorId, { openTime, closeTime }) {
  const problem = validateHours({ openTime, closeTime });
  if (problem) throw new Error(problem);

  return updateDoc(doc(db, "vendors", vendorId), {
    openTime: openTime.trim(),
    closeTime: closeTime.trim(),
  });
}

export async function setItemSoldOut(vendorId, itemId, soldOut) {
  return updateDoc(doc(db, "vendors", vendorId, "menu", itemId), {
    soldOut: Boolean(soldOut),
    // keep available in sync for backwards compatibility if needed
    available: !soldOut,
  });
}
