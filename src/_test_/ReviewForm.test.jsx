import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReviewForm from "../features/rating-review/ReviewForm.jsx";
import { submitReview } from "../features/rating-review/reviews.js";

vi.mock("../features/rating-review/reviews.js", () => ({
  submitReview: vi.fn(),
}));

const order = {
  id: "order-1",
  vendorId: "vendor-1",
  vendorName: "Pizza Party",
  studentUid: "student-1",
  studentName: "Aisyah",
};

describe("ReviewForm", () => {
  beforeEach(() => submitReview.mockReset());

  it("shows an error when no stars are chosen", async () => {
    render(<ReviewForm order={order} />);

    await userEvent.click(screen.getByRole("button", { name: "Post review" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Choose a star rating");
    expect(submitReview).not.toHaveBeenCalled();
  });

  it("submits the stars and the short review", async () => {
    submitReview.mockResolvedValue();
    render(<ReviewForm order={order} />);

    await userEvent.click(screen.getByRole("button", { name: "5 stars" }));
    await userEvent.type(screen.getByLabelText("Short review"), "Sedap!");
    await userEvent.click(screen.getByRole("button", { name: "Post review" }));

    expect(submitReview).toHaveBeenCalledWith(order, {
      rating: 5,
      comment: "Sedap!",
    });
  });
});
