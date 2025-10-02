"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { favoritesTable, reviewsTable } from "@/db/schema";

// Favorites actions
export async function addToFavorites(movie: {
  movieId: number;
  title: string;
  posterPath?: string;
  backdropPath?: string;
  overview?: string;
  releaseDate?: string;
  voteAverage?: number;
}) {
  try {
    await db.insert(favoritesTable).values({
      movieId: movie.movieId,
      title: movie.title,
      posterPath: movie.posterPath || null,
      backdropPath: movie.backdropPath || null,
      overview: movie.overview || null,
      releaseDate: movie.releaseDate || null,
      voteAverage: movie.voteAverage || null,
    });
    revalidatePath("/");
    revalidatePath("/favorites");
    return { success: true };
  } catch (error) {
    console.error("Error adding to favorites:", error);
    return { success: false, error: "Failed to add to favorites" };
  }
}

export async function removeFromFavorites(movieId: number) {
  try {
    await db.delete(favoritesTable).where(eq(favoritesTable.movieId, movieId));
    revalidatePath("/");
    revalidatePath("/favorites");
    return { success: true };
  } catch (error) {
    console.error("Error removing from favorites:", error);
    return { success: false, error: "Failed to remove from favorites" };
  }
}

export async function getFavorites() {
  try {
    return await db.select().from(favoritesTable).orderBy(favoritesTable.addedAt);
  } catch (error) {
    // Table might not exist yet - gracefully return empty array
    console.warn("Favorites table not initialized yet. Run: npm run db:generate && npm run db:push");
    return [];
  }
}

export async function isFavorite(movieId: number) {
  try {
    const result = await db
      .select()
      .from(favoritesTable)
      .where(eq(favoritesTable.movieId, movieId))
      .limit(1);
    return result.length > 0;
  } catch (error) {
    // Table might not exist yet - gracefully return false
    return false;
  }
}

// Review actions
export async function addReview(data: {
  movieId: number;
  movieTitle: string;
  rating: number;
  review: string;
}) {
  try {
    await db.insert(reviewsTable).values(data);
    revalidatePath(`/movie/${data.movieId}`);
    return { success: true };
  } catch (error) {
    console.error("Error adding review:", error);
    return { success: false, error: "Failed to add review" };
  }
}

export async function getReviewsForMovie(movieId: number) {
  try {
    const result = await db
      .select()
      .from(reviewsTable)
      .where(eq(reviewsTable.movieId, movieId))
      .orderBy(reviewsTable.createdAt);
    return result;
  } catch (error) {
    // Table might not exist yet - gracefully return empty array
    console.warn("Reviews table not initialized yet. Run: npm run db:generate && npm run db:push");
    return [];
  }
}

export async function getAllReviews() {
  try {
    return await db.select().from(reviewsTable).orderBy(reviewsTable.createdAt);
  } catch (error) {
    // Table might not exist yet - gracefully return empty array
    console.warn("Reviews table not initialized yet. Run: npm run db:generate && npm run db:push");
    return [];
  }
}
