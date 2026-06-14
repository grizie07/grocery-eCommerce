import { useEffect, useState } from "react";
import api from "../api/axios";

const Reviews = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await api.get(`/reviews/product/${productId}`);
      setReviews(res.data.reviews || []);
    } catch (err) {
      console.error("Fetch reviews error", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const submitReview = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/reviews", {
        productId,
        rating,
        comment,
      });

      setRating(5);
      setComment("");
      fetchReviews();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Customer Reviews</h4>

      {reviews.length === 0 && (
        <p className="text-sm text-gray-500">No reviews yet</p>
      )}

      <div className="space-y-2">
        {reviews.map((review) => (
          <div
            key={review._id}
            className="border rounded p-2 text-sm bg-gray-50"
          >
            <p className="font-medium">
              {review.user?.name} ⭐ {review.rating}/5
            </p>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Add review */}
      <form
        onSubmit={submitReview}
        className="mt-3 border-t pt-3"
      >
        <label className="block text-sm mb-1">Your Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border rounded p-1 w-full mb-2"
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="border rounded p-2 w-full mb-2"
          rows={2}
          required
        />

        {error && (
          <p className="text-red-600 text-sm mb-1">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default Reviews;
