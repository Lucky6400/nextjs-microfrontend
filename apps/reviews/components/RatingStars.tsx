type RatingStarsProps = {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
};

const sizeClasses = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

function StarIcon({ filled, partial }: { filled: boolean; partial: number }) {
  return (
    <span className="relative inline-block">
      <svg
        viewBox="0 0 20 20"
        className={`${filled ? "text-amber-400" : "text-slate-200"} h-full w-full`}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
      {partial > 0 && partial < 1 ? (
        <span className="absolute inset-0 overflow-hidden" style={{ width: `${partial * 100}%` }}>
          <svg viewBox="0 0 20 20" className="h-full w-full text-amber-400" aria-hidden>
            <path
              fill="currentColor"
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        </span>
      ) : null}
    </span>
  );
}

export default function RatingStars({
  rating,
  max = 5,
  size = "md",
  showValue = false,
}: RatingStarsProps) {
  const stars = Array.from({ length: max }, (_, index) => {
    const value = rating - index;
    if (value >= 1) return { filled: true, partial: 0 };
    if (value > 0) return { filled: false, partial: value };
    return { filled: false, partial: 0 };
  });

  return (
    <div className="inline-flex items-center gap-1" aria-label={`${rating.toFixed(1)} out of ${max} stars`}>
      <div className={`flex items-center gap-0.5 ${sizeClasses[size]}`}>
        {stars.map((star, index) => (
          <StarIcon key={index} filled={star.filled} partial={star.partial} />
        ))}
      </div>
      {showValue ? <span className="text-sm font-medium text-slate-700">{rating.toFixed(1)}</span> : null}
    </div>
  );
}
