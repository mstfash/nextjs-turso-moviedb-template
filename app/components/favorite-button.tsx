"use client";

import { useTransition, useState, useEffect } from "react";
import { addToFavorites, removeFromFavorites, isFavorite } from "@/app/actions";
import { Movie } from "@/lib/tmdb";

export function FavoriteButton({ movie }: { movie: Movie }) {
  const [isPending, startTransition] = useTransition();
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    isFavorite(movie.id).then(setFavorite);
  }, [movie.id]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    startTransition(async () => {
      if (favorite) {
        await removeFromFavorites(movie.id);
        setFavorite(false);
      } else {
        await addToFavorites({
          movieId: movie.id,
          title: movie.title,
          posterPath: movie.poster_path || undefined,
          backdropPath: movie.backdrop_path || undefined,
          overview: movie.overview,
          releaseDate: movie.release_date,
          voteAverage: movie.vote_average,
        });
        setFavorite(true);
      }
    });
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 hover:bg-black/70 hover:scale-110 transition-all duration-200 cursor-pointer"
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
    >
      <span className="text-2xl">
        {favorite ? "❤️" : "🤍"}
      </span>
    </button>
  );
}

