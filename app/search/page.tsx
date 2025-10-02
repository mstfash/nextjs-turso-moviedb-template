import { Suspense } from "react";
import { searchMovies } from "@/lib/tmdb";
import { MovieCard } from "../components/movie-card";
import { SearchBar } from "../components/search-bar";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

async function SearchResults({ query }: { query: string }) {
  const data = await searchMovies(query);

  if (data.results.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-white/70 text-xl">No results found for "{query}"</p>
        <p className="text-white/50 mt-2">Try searching for something else</p>
      </div>
    );
  }

  return (
    <>
      <p className="text-white/70 mb-6">
        Found {data.total_results} results for "{query}"
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q || "";

  return (
    <div className="min-h-screen bg-black">
      <div className="bg-gradient-to-b from-purple-900/30 to-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-black text-white mb-6 text-center">
            🔍 Search Movies
          </h1>
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {query ? (
          <Suspense
            fallback={
              <div className="text-center py-20">
                <div className="text-white text-xl">Searching...</div>
              </div>
            }
          >
            <SearchResults query={query} />
          </Suspense>
        ) : (
          <div className="text-center py-20">
            <p className="text-white/70 text-xl">Enter a search query to find movies</p>
          </div>
        )}
      </div>
    </div>
  );
}

