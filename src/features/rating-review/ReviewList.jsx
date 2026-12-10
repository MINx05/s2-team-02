// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

import { useState } from "react";
import Stars from "./Stars.jsx";
import { replyToReview } from "./reviews.js";
import { MAX_COMMENT_LENGTH, validateReply } from "./review-utils.js";

function ReviewItem({ review, canReply }) {
  const [reply, setReply] = useState(review.reply ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const replyId = `review-reply-${review.id}`;

  async function handleReply(event) {
    event.preventDefault();

    const problem = validateReply(reply);
    if (problem) {
      setError(problem);
      return;
    }

    setSaving(true);
    setError("");
    try {
      await replyToReview(review.id, reply);
    } catch (err) {
      setError(`Could not save the reply: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="review-item">
      <div className="row">
        <p className="cart-name">{review.studentName || "Student"}</p>
        <Stars value={review.rating} />
      </div>
      {review.createdAt && (
        <p className="muted">
          {review.createdAt.toDate().toLocaleDateString("en-MY")}
        </p>
      )}
      <p className="muted">{review.comment}</p>

      {review.reply && (
        <div className="review-reply">
          <p className="cart-name">Vendor reply</p>
          <p className="muted">{review.reply}</p>
        </div>
      )}

      {canReply && (
        <form className="review-form" onSubmit={handleReply}>
          <label htmlFor={replyId}>
            {review.reply ? "Update your reply" : "Reply to this review"}
          </label>
          <textarea
            id={replyId}
            rows={2}
            maxLength={MAX_COMMENT_LENGTH}
            placeholder="Thank the student or answer their feedback"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-small" disabled={saving}>
            {saving ? "Saving…" : review.reply ? "Update reply" : "Post reply"}
          </button>
        </form>
      )}
    </article>
  );
}

function ReviewList({ reviews, canReply = false }) {
  return (
    <ul className="review-list">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewItem review={review} canReply={canReply} />
        </li>
      ))}
    </ul>
  );
}

export default ReviewList;
