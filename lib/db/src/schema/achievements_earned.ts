import { pgTable, integer, serial, text, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const achievementsEarnedTable = pgTable("achievements_earned", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  achievementKey: text("achievement_key").notNull(),
  earnedAt: timestamp("earned_at").defaultNow().notNull(),
});

export type AchievementEarned = typeof achievementsEarnedTable.$inferSelect;
