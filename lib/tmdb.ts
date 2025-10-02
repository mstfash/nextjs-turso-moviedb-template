// TMDB API configuration and helper functions
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const IMAGE_SIZES = {
  poster: {
    small: "w185",
    medium: "w342",
    large: "w500",
    original: "original",
  },
  backdrop: {
    small: "w300",
    medium: "w780",
    large: "w1280",
    original: "original",
  },
};

export function getImageUrl(path: string | null, size: string = "w500"): string {
  if (!path) return "/placeholder-movie.png";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids?: number[];
  adult: boolean;
  original_language: string;
  original_title: string;
};

export type MovieDetails = Movie & {
  genres: { id: number; name: string }[];
  runtime: number;
  status: string;
  tagline: string;
  budget: number;
  revenue: number;
  production_companies: { id: number; name: string; logo_path: string | null }[];
};

export type Cast = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
};

export type Video = {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
};

async function fetchTMDB(endpoint: string, params: Record<string, string> = {}) {
  if (!TMDB_API_KEY) {
    throw new Error("TMDB_API_KEY is not set in environment variables");
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", TMDB_API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.statusText}`);
  }

  return response.json();
}

export async function getPopularMovies(page: number = 1): Promise<{ results: Movie[]; total_pages: number; total_results: number }> {
  return fetchTMDB("/movie/popular", { page: page.toString() });
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week"): Promise<{ results: Movie[] }> {
  return fetchTMDB(`/trending/movie/${timeWindow}`);
}

export async function getTopRatedMovies(page: number = 1): Promise<{ results: Movie[]; total_pages: number }> {
  return fetchTMDB("/movie/top_rated", { page: page.toString() });
}

export async function getNowPlayingMovies(page: number = 1): Promise<{ results: Movie[] }> {
  return fetchTMDB("/movie/now_playing", { page: page.toString() });
}

export async function getUpcomingMovies(page: number = 1): Promise<{ results: Movie[] }> {
  return fetchTMDB("/movie/upcoming", { page: page.toString() });
}

export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  return fetchTMDB(`/movie/${movieId}`);
}

export async function getMovieCredits(movieId: number): Promise<{ cast: Cast[]; crew: any[] }> {
  return fetchTMDB(`/movie/${movieId}/credits`);
}

export async function getMovieVideos(movieId: number): Promise<{ results: Video[] }> {
  return fetchTMDB(`/movie/${movieId}/videos`);
}

export async function getSimilarMovies(movieId: number): Promise<{ results: Movie[] }> {
  return fetchTMDB(`/movie/${movieId}/similar`);
}

export async function searchMovies(query: string, page: number = 1): Promise<{ results: Movie[]; total_pages: number; total_results: number }> {
  return fetchTMDB("/search/movie", { query, page: page.toString() });
}

export async function getMoviesByGenre(genreId: number, page: number = 1): Promise<{ results: Movie[] }> {
  return fetchTMDB("/discover/movie", { 
    with_genres: genreId.toString(),
    page: page.toString(),
  });
}

export const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

