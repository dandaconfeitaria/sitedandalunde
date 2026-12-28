CREATE TABLE `music_connections` (
	`first` text NOT NULL,
	`second` text NOT NULL,
	`requester` text NOT NULL,
	`accepted` integer DEFAULT false NOT NULL,
	`first_shares` integer DEFAULT false NOT NULL,
	`second_shares` integer DEFAULT false NOT NULL,
	PRIMARY KEY(`first`, `second`),
	FOREIGN KEY (`first`) REFERENCES `music_members`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`second`) REFERENCES `music_members`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `music_events` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`starts_at` text NOT NULL,
	`location` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `music_members` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`field` text NOT NULL,
	`goal` text NOT NULL,
	`genres` text NOT NULL,
	`taste` text NOT NULL,
	`contact` text NOT NULL,
	`consent_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `music_playlists` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`title` text NOT NULL,
	`url` text NOT NULL,
	FOREIGN KEY (`owner`) REFERENCES `music_members`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `music_playlists_url_unique` ON `music_playlists` (`url`);