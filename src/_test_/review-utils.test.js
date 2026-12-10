import { describe, it, expect } from "vitest";
import {
  averageRating,
  MAX_COMMENT_LENGTH,
  validateReply,
  validateReview,
} from "../features/rating-review/review-utils.js";

describe("validateReview", () => {
  it("accepts 1-5 stars and a short review", () => {
    expect(validateReview({ rating: 4, comment: "Sedap!" })).toBeNull();
  });

  it("requires a star rating", () => {
    expect(validateReview({ rating: 0, comment: "Sedap!" })).toMatch(
      /1 to 5/,
    );
  });

  it("requires a short review", () => {
    expect(validateReview({ rating: 5, comment: "  " })).toMatch(/at least/);
  });

  it("rejects a review that is too long", () => {
    expect(
      validateReview({ rating: 5, comment: "a".repeat(MAX_COMMENT_LENGTH + 1) }),
    ).toMatch(/500/);
  });
});

describe("validateReply", () => {
  it("requires some text", () => {
    expect(validateReply("   ")).toMatch(/reply/);
  });

  it("accepts a short reply", () => {
    expect(validateReply("Thank you!")).toBeNull();
  });
});

describe("averageRating", () => {
  it("returns 0 when there are no reviews", () => {
    expect(averageRating([])).toBe(0);
  });

  it("averages the star ratings", () => {
    expect(averageRating([{ rating: 5 }, { rating: 3 }])).toBe(4);
  });
});
