import { Suspense } from "react";
import { getPopularMovies, getTrendingMovies, getTopRatedMovies } from "@/lib/tmdb";
import { MovieCard } from "./components/movie-card";
import { SearchBar } from "./components/search-bar";
import Link from "next/link";

function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse"
        />
      ))}
    </div>
  );
}

async function TrendingSection() {
  const data = await getTrendingMovies("week");
  const movies = data.results.slice(0, 10);

  return (
    <section>
      <h2 className="text-3xl font-bold text-white mb-6">🔥 Trending This Week</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

async function PopularSection() {
  const data = await getPopularMovies(1);
  const movies = data.results.slice(0, 10);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">⭐ Popular Movies</h2>
        <Link 
          href="/popular" 
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

async function TopRatedSection() {
  const data = await getTopRatedMovies(1);
  const movies = data.results.slice(0, 10);

  return (
    <section>
      <h2 className="text-3xl font-bold text-white mb-6">🏆 Top Rated</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-purple-900/30 to-black py-20 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-4">
            🎬 <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">MovieDB</span>
          </h1>
          <p className="text-xl text-white/70 mb-8">
            Discover millions of movies, TV shows, and people. Powered by TMDB.
          </p>
          <SearchBar />
          
          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
            <Link
              href="/favorites"
              className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all"
            >
              ❤️ My Favorites
            </Link>
            <Link
              href="/top-rated"
              className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all"
            >
              🏆 Top Rated
            </Link>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        <Suspense fallback={<MovieGridSkeleton />}>
          <TrendingSection />
        </Suspense>

        <Suspense fallback={<MovieGridSkeleton />}>
          <PopularSection />
        </Suspense>

        <Suspense fallback={<MovieGridSkeleton />}>
          <TopRatedSection />
        </Suspense>
      </div>
    </div>
  );
}
