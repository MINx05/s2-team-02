// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

import { useSubscription } from "../../hooks/useSubscription.js";
import ReviewList from "./ReviewList.jsx";
import { subscribeToVendorReviews } from "./reviews.js";
import { averageRating } from "./review-utils.js";

function VendorReviews({ vendorId, canReply = false }) {
  const {
    data: reviews,
    loading,
    error,
  } = useSubscription(subscribeToVendorReviews, [vendorId], []);

  if (loading) {
    return (
      <p className="muted" role="status">
        Loading reviews…
      </p>
    );
  }

  if (error) {
    return (
      <p className="field-error" role="alert">
        Could not load reviews: {error}
      </p>
    );
  }

  const average = averageRating(reviews);

  return (
    <div className="card">
      <div className="row">
        <h3>{canReply ? "Customer reviews" : "Reviews"}</h3>
        {reviews.length > 0 && (
          <span className="muted">
            {average.toFixed(1)} / 5 · {reviews.length} review
            {reviews.length === 1 ? "" : "s"}
          </span>
        )}
      </div>
      {reviews.length === 0 ? (
        <p className="muted">
          No reviews yet. Students can review after they collect an order.
        </p>
      ) : (
        <ReviewList reviews={reviews} canReply={canReply} />
      )}
    </div>
  );
}

export default VendorReviews;
