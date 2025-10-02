import { getFavorites } from "../actions";
import { MovieCard } from "../components/movie-card";
import Link from "next/link";

export const metadata = {
  title: "My Favorites - MovieDB",
  description: "Your favorite movies collection",
};

export default async function FavoritesPage() {
  const favorites = await getFavorites();

  return (
    <div className="min-h-screen bg-black">
      <div className="bg-gradient-to-b from-purple-900/30 to-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-block text-white/70 hover:text-white mb-4 transition-colors"
          >
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-black text-white mb-2">
            ❤️ My Favorites
          </h1>
          <p className="text-white/70 text-lg">
            {favorites.length} {favorites.length === 1 ? "movie" : "movies"} in your collection
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {favorites.map((fav) => (
              <MovieCard
                key={fav.id}
                movie={{
                  id: fav.movieId,
                  title: fav.title,
                  poster_path: fav.posterPath,
                  backdrop_path: fav.backdropPath,
                  overview: fav.overview || "",
                  release_date: fav.releaseDate || "",
                  vote_average: fav.voteAverage || 0,
                  vote_count: 0,
                  popularity: 0,
                  adult: false,
                  original_language: "",
                  original_title: fav.title,
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-white/70 text-xl mb-6">You haven't added any favorites yet</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold transition-all"
            >
              Browse Movies
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

