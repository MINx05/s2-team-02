// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

import { useState } from "react";
import Stars from "./Stars.jsx";
import { submitReview } from "./reviews.js";
import { MAX_COMMENT_LENGTH, validateReview } from "./review-utils.js";

function ReviewForm({ order }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const commentId = `review-comment-${order.id}`;

  async function handleSubmit(event) {
    event.preventDefault();

    const problem = validateReview({ rating, comment });
    if (problem) {
      setError(problem);
      return;
    }

    setSaving(true);
    setError("");
    try {
      await submitReview(order, { rating, comment });
    } catch (err) {
      setError(`Could not save your review: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h4>Rate this pickup</h4>
      <p className="muted">How was your food from {order.vendorName}?</p>
      <Stars value={rating} onChange={setRating} label="Your rating" />
      <label htmlFor={commentId}>Short review</label>
      <textarea
        id={commentId}
        rows={3}
        maxLength={MAX_COMMENT_LENGTH}
        placeholder="What did you enjoy?"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <p className="muted">
        {comment.trim().length}/{MAX_COMMENT_LENGTH} characters
      </p>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-small" disabled={saving}>
        {saving ? "Saving…" : "Post review"}
      </button>
    </form>
  );
}

export default ReviewForm;
