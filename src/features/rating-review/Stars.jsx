// Feature: Ratings and Reviews  · owner 2414181,
// Lets students rate a shop; the shop's vendor can reply.

const STARS = [1, 2, 3, 4, 5];

function Stars({ value = 0, onChange, label = "Rating" }) {
  if (!onChange) {
    return (
      <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
        {STARS.map((star) => (
          <span
            key={star}
            className={star <= value ? "star on" : "star"}
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <fieldset className="review-stars">
      <legend>{label}</legend>
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? "star-btn on" : "star-btn"}
          aria-label={`${star} star${star === 1 ? "" : "s"}`}
          aria-pressed={value === star}
          onClick={() => onChange(star)}
        >
          ★
        </button>
      ))}
    </fieldset>
  );
}

export default Stars;
