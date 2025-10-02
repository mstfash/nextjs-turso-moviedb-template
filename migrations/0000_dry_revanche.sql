CREATE TABLE `favorites` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`movie_id` integer NOT NULL,
	`title` text NOT NULL,
	`poster_path` text,
	`backdrop_path` text,
	`overview` text,
	`release_date` text,
	`vote_average` real,
	`added_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `favorites_movie_id_unique` ON `favorites` (`movie_id`);--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`movie_id` integer NOT NULL,
	`movie_title` text NOT NULL,
	`rating` integer NOT NULL,
	`review` text NOT NULL,
	`created_at` integer
);
