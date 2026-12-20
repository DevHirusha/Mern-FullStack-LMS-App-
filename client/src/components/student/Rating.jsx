import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa6";

const Rating = ({
  initialRating = 0,
  onRate,
  readOnly = false,
  disabled = false,
  size = 20,
  showValue = false,
  label = "Rating",
}) => {
  const [rating, setRating] = useState(initialRating || 0);
  const [hovered, setHovered] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  // Sync external changes
  useEffect(() => {
    setRating(initialRating || 0);
  }, [initialRating]);

  const interactive = !readOnly && !disabled && !submitting;
  const displayValue = hovered || rating;

  const handleRate = async (value) => {
    if (!interactive) return;
    const previous = rating;

    setRating(value); // optimistic
    setError(false);

    if (onRate) {
      setSubmitting(true);
      try {
        await onRate(value);
      } catch (err) {
        console.error("Rating save failed:", err);
        setRating(previous); // rollback
        setError(true);
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <div
        role="radiogroup"
        aria-label={label}
        aria-readonly={readOnly}
        aria-disabled={disabled || submitting}
        aria-busy={submitting}
        className="inline-flex items-center gap-1"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= displayValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              disabled={!interactive}
              onClick={() => handleRate(star)}
              onMouseEnter={() => interactive && setHovered(star)}
              onMouseLeave={() => interactive && setHovered(0)}
              onFocus={() => interactive && setHovered(star)}
              onBlur={() => interactive && setHovered(0)}
              className={`transition-transform duration-150 ${
                interactive
                  ? "hover:scale-110 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-1 rounded"
                  : "cursor-default"
              }`}
            >
              <FaStar
                size={size}
                aria-hidden="true"
                className={`transition-colors duration-150 ${
                  isFilled ? "text-yellow-400" : "text-gray-300"
                }`}
              />
            </button>
          );
        })}

        {showValue && (
          <span
            className="ml-2 text-sm font-semibold text-gray-700 tabular-nums"
            aria-hidden="true"
          >
            {rating > 0 ? rating.toFixed(1) : "—"}
          </span>
        )}

        {submitting && (
          <span
            className="ml-2 text-xs text-gray-400 animate-pulse"
            aria-hidden="true"
          >
            Saving…
          </span>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500" role="alert">
          Couldn&apos;t save your rating. Please try again.
        </p>
      )}
    </div>
  );
};

export default Rating;
