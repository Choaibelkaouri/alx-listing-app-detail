import { Review } from "@/interfaces/index";

interface ReviewSectionProps {
  reviews: Review[];
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="mt-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">Reviews</h3>
        <p className="text-gray-600 text-sm">No reviews yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
        Reviews ({reviews.length})
      </h3>
      <div className="space-y-5">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-sm text-gray-900">
                  {review.name}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-xs text-yellow-500">
                <span>★</span>
                <span className="font-medium text-gray-800">
                  {review.rating.toFixed(1)}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
