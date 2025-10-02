import { Suspense } from "react";
import { getTopRatedMovies } from "@/lib/tmdb";
import { MovieCard } from "../components/movie-card";
import Link from "next/link";

export const metadata = {
  title: "Top Rated Movies - MovieDB",
  description: "Browse the highest-rated movies of all time",
};

async function TopRatedGrid({ page }: { page: number }) {
  const data = await getTopRatedMovies(page);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {data.results.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default async function TopRatedPage() {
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
            🏆 Top Rated Movies
          </h1>
          <p className="text-white/70 text-lg">
            The highest-rated movies according to TMDB users
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <Suspense
          fallback={
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse"
                />
              ))}
            </div>
          }
        >
          <TopRatedGrid page={1} />
        </Suspense>
      </div>
    </div>
  );
}

