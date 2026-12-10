// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

export const MIN_COMMENT_LENGTH = 3;
export const MAX_COMMENT_LENGTH = 500;

// Pure helpers: no Firebase, so they are easy to test in isolation.
export function validateReview({ rating, comment }) {
  const text = (comment ?? "").trim();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return "Choose a star rating from 1 to 5.";
  }
  if (text.length < MIN_COMMENT_LENGTH) {
    return `Write a short review (at least ${MIN_COMMENT_LENGTH} characters).`;
  }
  if (text.length > MAX_COMMENT_LENGTH) {
    return `Keep your review under ${MAX_COMMENT_LENGTH} characters.`;
  }

  return null;
}

export function validateReply(reply) {
  const text = (reply ?? "").trim();

  if (!text) return "Write a short reply first.";
  if (text.length > MAX_COMMENT_LENGTH) {
    return `Keep the reply under ${MAX_COMMENT_LENGTH} characters.`;
  }

  return null;
}

export function averageRating(reviews) {
  if (!reviews?.length) return 0;

  const total = reviews.reduce(
    (sum, review) => sum + Number(review.rating ?? 0),
    0,
  );
  return total / reviews.length;
}
