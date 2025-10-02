"use client";

import { useState, useTransition } from "react";
import { addReview } from "@/app/actions";

export function ReviewForm({ movieId, movieTitle }: { movieId: number; movieTitle: string }) {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [isPending, startTransition] = useTransition();
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    startTransition(async () => {
      await addReview({
        movieId,
        movieTitle,
        rating,
        review,
      });
      setReview("");
      setRating(5);
      setShowForm(false);
    });
  };

  if (!showForm) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold transition-all cursor-pointer"
      >
        ✍️ Write a Review
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
      <div>
        <label className="block text-white font-semibold mb-2">
          Your Rating: {rating}/10
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-white/50 text-sm mt-1">
          <span>1</span>
          <span>10</span>
        </div>
      </div>

      <div>
        <label htmlFor="review" className="block text-white font-semibold mb-2">
          Your Review
        </label>
        <textarea
          id="review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          required
          rows={4}
          placeholder="Share your thoughts about this movie..."
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 resize-none"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isPending || !review.trim()}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isPending ? "Submitting..." : "Submit Review"}
        </button>
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

