import { StarIcon } from "lucide-react";

const Star = ({ filled }: { filled: boolean }) => {
  const fill = filled ? "fill-yellow-500" : "fill-white";
  return <StarIcon className={`h-6 w-6 text-yellow-500 ${fill}`} />;
};

const MAX_RATING = 5;
export const RatingBar = ({ rating }: { rating: number }) => {
  const filledStars = Math.floor(rating);
  const emptyStars = MAX_RATING - filledStars;

  const renderStars = (count: number, filled: boolean) => {
    return [...Array(count)].map((_, i) => (
      <Star key={`${filled}-${i}`} filled={filled} />
    ));
  };

  return (
    <div className="flex flex-row flex-nowrap">
      {renderStars(filledStars, true)}
      {emptyStars > 0 && renderStars(emptyStars, false)}
    </div>
  );
};
