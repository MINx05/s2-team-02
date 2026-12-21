// Feature: Opening Hours and Sold Out · owner 2413929
// Firestore service functions for hours and sold-out status.

import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase.js";
import { validateHours } from "./hours-utils.js";

export async function updateVendorHours(vendorId, { openTime, closeTime }) {
  const problem = validateHours({ openTime, closeTime });
  if (problem) throw new Error(problem);

  // Format the display string (e.g., "08:00" -> "8:00 am")
  const format = (t) => {
    const [h, m] = t.split(":").map(Number);
    const ampm = h >= 12 ? "pm" : "am";
    const hr = h % 12 || 12;
    return `${hr}:${String(m).padStart(2, "0")} ${ampm}`;
  };
  const openHours = `${format(openTime)} - ${format(closeTime)}`;

  return updateDoc(doc(db, "vendors", vendorId), {
    openTime: openTime.trim(),
    closeTime: closeTime.trim(),
    openHours,
  });
}

export async function setItemSoldOut(vendorId, itemId, soldOut) {
  return updateDoc(doc(db, "vendors", vendorId, "menu", itemId), {
    soldOut: Boolean(soldOut),
    // keep available in sync for backwards compatibility if needed
    available: !soldOut,
  });
}
