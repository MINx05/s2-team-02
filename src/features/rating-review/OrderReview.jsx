// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

import ReviewForm from "./ReviewForm.jsx";
import Stars from "./Stars.jsx";

// Shown on the student's order once the vendor marks it Collected.
function OrderReview({ order, review }) {
  if (!review) return <ReviewForm order={order} />;

  return (
    <div className="review-item">
      <div className="row">
        <Stars value={review.rating} />
        <span className="muted">Your review</span>
      </div>
      <p className="muted">{review.comment}</p>
      {review.reply && (
        <div className="review-reply">
          <p className="cart-name">{order.vendorName} replied</p>
          <p className="muted">{review.reply}</p>
        </div>
      )}
    </div>
  );
}

export default OrderReview;
