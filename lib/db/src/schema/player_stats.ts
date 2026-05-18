import { pgTable, integer, serial, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const playerStatsTable = pgTable("player_stats", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }).unique(),
  xp: integer("xp").notNull().default(0),
  coins: integer("coins").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  bestStreak: integer("best_streak").notNull().default(0),
  perfects: integer("perfects").notNull().default(0),
  totalWords: integer("total_words").notNull().default(0),
  hintsUsed: integer("hints_used").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type PlayerStats = typeof playerStatsTable.$inferSelect;
