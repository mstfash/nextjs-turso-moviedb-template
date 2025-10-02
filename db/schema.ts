import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// Favorites/watchlist table for storing user's favorite movies
export const favoritesTable = sqliteTable("favorites", {
  id: integer().primaryKey({ autoIncrement: true }),
  movieId: integer("movie_id").notNull().unique(),
  title: text().notNull(),
  posterPath: text("poster_path"),
  backdropPath: text("backdrop_path"),
  overview: text(),
  releaseDate: text("release_date"),
  voteAverage: real("vote_average"),
  addedAt: integer("added_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Movie reviews table
export const reviewsTable = sqliteTable("reviews", {
  id: integer().primaryKey({ autoIncrement: true }),
  movieId: integer("movie_id").notNull(),
  movieTitle: text("movie_title").notNull(),
  rating: integer().notNull(), // 1-10
  review: text().notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
