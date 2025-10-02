import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getSimilarMovies,
  getImageUrl,
  IMAGE_SIZES,
} from "@/lib/tmdb";
import { MovieCard } from "@/app/components/movie-card";
import { FavoriteButton } from "@/app/components/favorite-button";
import { getReviewsForMovie } from "@/app/actions";
import { ReviewForm } from "./review-form";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const movieId = parseInt(id);
  
  try {
    const movie = await getMovieDetails(movieId);
    return {
      title: `${movie.title} (${new Date(movie.release_date).getFullYear()}) - MovieDB`,
      description: movie.overview,
    };
  } catch {
    return {
      title: "Movie Not Found - MovieDB",
    };
  }
}

async function MovieDetailsContent({ movieId }: { movieId: number }) {
  const [movie, credits, videos, similar, reviews] = await Promise.all([
    getMovieDetails(movieId),
    getMovieCredits(movieId),
    getMovieVideos(movieId),
    getSimilarMovies(movieId),
    getReviewsForMovie(movieId),
  ]);

  const backdropUrl = movie.backdrop_path 
    ? getImageUrl(movie.backdrop_path, IMAGE_SIZES.backdrop.large)
    : null;
  const posterUrl = getImageUrl(movie.poster_path, IMAGE_SIZES.poster.large);
  const trailer = videos.results.find((v) => v.type === "Trailer" && v.site === "YouTube");
  const cast = credits.cast.slice(0, 10);

  return (
    <>
      {/* Backdrop Hero */}
      <div className="relative h-[60vh] min-h-[500px]">
        {backdropUrl ? (
          <>
            <Image
              src={backdropUrl}
              alt={movie.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </>
        ) : (
          <>
            {/* Fallback: Use poster with blur effect */}
            {movie.poster_path && (
              <>
                <Image
                  src={posterUrl}
                  alt={movie.title}
                  fill
                  priority
                  className="object-cover blur-2xl scale-110 opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/50" />
              </>
            )}
            {/* If no poster either, just show gradient */}
            {!movie.poster_path && (
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-black to-black" />
            )}
          </>
        )}

        {/* Back Button */}
        <div className="absolute top-4 left-4 right-4 md:top-8 md:left-8 z-10 max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/70 hover:border-white/40 transition-all duration-200 group shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            <span className="font-medium">Back</span>
          </Link>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2">
              {movie.title}
            </h1>
            <p className="text-base md:text-xl text-white/80 mb-4">
              {movie.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm md:text-base text-white/70">
              <span>{new Date(movie.release_date).getFullYear()}</span>
              <span>•</span>
              <span>{movie.runtime} min</span>
              <span>•</span>
              <div className="flex items-center space-x-1 bg-yellow-500/20 px-3 py-1 rounded">
                <span className="text-yellow-500">⭐</span>
                <span className="text-yellow-500 font-semibold">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Poster & Actions */}
          <div>
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-4">
              <Image
                src={posterUrl}
                alt={movie.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-3">
              <FavoriteButton movie={movie} />
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-center font-semibold transition-colors"
                >
                  ▶️ Watch Trailer
                </a>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">Overview</h2>
              <p className="text-white/70 text-base md:text-lg leading-relaxed">{movie.overview}</p>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">Genres</h2>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">Cast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                {cast.map((actor) => (
                  <div key={actor.id} className="text-center">
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2 bg-white/5">
                      {actor.profile_path ? (
                        <Image
                          src={getImageUrl(actor.profile_path, IMAGE_SIZES.poster.small)}
                          alt={actor.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">
                          👤
                        </div>
                      )}
                    </div>
                    <p className="text-white font-semibold text-xs sm:text-sm truncate">{actor.name}</p>
                    <p className="text-white/60 text-xs truncate">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4">User Reviews</h2>
              <ReviewForm movieId={movie.id} movieTitle={movie.title} />
              
              {reviews.length > 0 ? (
                <div className="space-y-4 mt-6">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-6 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-yellow-500">⭐</span>
                          <span className="text-white font-semibold">{review.rating}/10</span>
                        </div>
                        <span className="text-white/50 text-sm">
                          {review.createdAt ? new Date(review.createdAt.toString()).toLocaleDateString() : 'Just now'}
                        </span>
                      </div>
                      <p className="text-white/80">{review.review}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white/50 text-center py-8">
                  No reviews yet. Be the first to review!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similar.results.length > 0 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Similar Movies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {similar.results.slice(0, 10).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  const movieId = parseInt(id);

  if (isNaN(movieId)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-white text-2xl">Loading...</div>
          </div>
        }
      >
        <MovieDetailsContent movieId={movieId} />
      </Suspense>
    </div>
  );
}

