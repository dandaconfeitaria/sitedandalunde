import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const members = sqliteTable("music_members", {
  id: text().primaryKey(),
  name: text().notNull(),
  field: text().notNull(),
  goal: text().notNull(),
  intent: text().notNull().default("profissional"),
  genres: text().notNull(),
  taste: text().notNull(),
  contact: text().notNull(),
  consentAt: integer("consent_at").notNull(),
});

export const connections = sqliteTable("music_connections", {
  first: text().notNull().references(() => members.id, { onDelete: "cascade" }),
  second: text().notNull().references(() => members.id, { onDelete: "cascade" }),
  requester: text().notNull(),
  intent: text().notNull().default("profissional"),
  accepted: integer({ mode: "boolean" }).notNull().default(false),
  firstShares: integer("first_shares", { mode: "boolean" }).notNull().default(false),
  secondShares: integer("second_shares", { mode: "boolean" }).notNull().default(false),
}, table => [primaryKey({ columns: [table.first, table.second] })]);

export const playlists = sqliteTable("music_playlists", {
  id: text().primaryKey(),
  owner: text().notNull().references(() => members.id, { onDelete: "cascade" }),
  title: text().notNull(),
  url: text().notNull().unique(),
});

export const events = sqliteTable("music_events", {
  id: text().primaryKey(),
  title: text().notNull(),
  startsAt: text("starts_at").notNull(),
  location: text().notNull(),
});
