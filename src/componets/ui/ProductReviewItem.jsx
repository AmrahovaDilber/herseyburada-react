import { FaStar } from "react-icons/fa";

export default function ProductReviewItem({ review }) {
  const generateRandomDate = () => {
    const currentDate = new Date();
    const randomDaysAgo = Math.floor(Math.random() * 30);
    const randomDate = new Date(currentDate);
    randomDate.setDate(currentDate.getDate() - randomDaysAgo);
    return randomDate.toLocaleDateString();
  };

  return (
    <div className="border-b border-stone-200 py-6 dark:border-stone-700">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF7518] text-base font-medium text-stone-950">
            {review.userName ? review.userName[0].toUpperCase() : "U"}
          </div>
          <div>
            <p className="text-sm font-medium text-stone-900 dark:text-gray-200">
              {review.userName || "Anonymous"}
            </p>
            <p className="text-xs text-stone-600 dark:text-gray-400">
              {review.date
                ? new Date(review.date).toLocaleDateString()
                : generateRandomDate()}
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-0.5"
          role="img"
          aria-label={`Reytinq: 5 ulduzdan ${review.rating}`}
        >
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`w-4 h-4 ${
                i < review.rating ? "text-amber-400" : "text-stone-300 dark:text-gray-600"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="font-light leading-relaxed text-stone-700 dark:text-gray-300">
        <p className="text-sm sm:text-base">{review.comment}</p>
      </div>
    </div>
  );
}
