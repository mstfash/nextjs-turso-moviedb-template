import Link from "next/link";
import Image from "next/image";
import { Movie, getImageUrl, IMAGE_SIZES } from "@/lib/tmdb";
import { FavoriteButton } from "./favorite-button";

export function MovieCard({ movie }: { movie: Movie }) {
  const posterUrl = getImageUrl(movie.poster_path, IMAGE_SIZES.poster.medium);
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";

  return (
    <div className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
      <Link href={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden bg-white/5">
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-bold text-lg line-clamp-2 mb-1">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">{year}</span>
            <div className="flex items-center space-x-1 bg-yellow-500/20 px-2 py-1 rounded">
              <span className="text-yellow-500">⭐</span>
              <span className="text-yellow-500 font-semibold">
                {movie.vote_average.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </Link>
      
      <div className="absolute top-2 right-2 z-10">
        <FavoriteButton movie={movie} />
      </div>
    </div>
  );
}

