// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../firebase.js";
import { validateReply, validateReview } from "./review-utils.js";

const list = (snapshot) =>
  snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

const newestFirst = (a, b) =>
  (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0);

// The review document id IS the order id. Firestore therefore gives us
// "one review per order" for free: a second create hits an existing document.
export async function submitReview(order, { rating, comment }) {
  const problem = validateReview({ rating, comment });
  if (problem) throw new Error(problem);

  return setDoc(doc(db, "reviews", order.id), {
    orderId: order.id,
    vendorId: order.vendorId,
    vendorName: order.vendorName ?? "",
    studentUid: order.studentUid,
    studentName: order.studentName ?? "",
    rating,
    comment: comment.trim(),
    createdAt: serverTimestamp(),
  });
}

export async function replyToReview(reviewId, reply) {
  const problem = validateReply(reply);
  if (problem) throw new Error(problem);

  return updateDoc(doc(db, "reviews", reviewId), {
    reply: reply.trim(),
    replyAt: serverTimestamp(),
  });
}

export function subscribeToMyReviews(uid, onData, onError) {
  const q = query(collection(db, "reviews"), where("studentUid", "==", uid));

  return onSnapshot(q, (s) => onData(list(s).sort(newestFirst)), onError);
}

export function subscribeToVendorReviews(vendorId, onData, onError) {
  const q = query(collection(db, "reviews"), where("vendorId", "==", vendorId));

  return onSnapshot(q, (s) => onData(list(s).sort(newestFirst)), onError);
}
