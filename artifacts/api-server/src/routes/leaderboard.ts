import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, playerStatsTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/leaderboard", async (_req, res) => {
  const rows = await db
    .select({
      username: usersTable.username,
      xp: playerStatsTable.xp,
      coins: playerStatsTable.coins,
      streak: playerStatsTable.streak,
      bestStreak: playerStatsTable.bestStreak,
      perfects: playerStatsTable.perfects,
      totalWords: playerStatsTable.totalWords,
    })
    .from(playerStatsTable)
    .innerJoin(usersTable, eq(playerStatsTable.userId, usersTable.id))
    .orderBy(desc(playerStatsTable.xp))
    .limit(50);

  const result = rows.map((row, i) => ({
    rank: i + 1,
    username: row.username,
    level: xpToLevel(row.xp),
    xp: row.xp,
    streak: row.streak,
    bestStreak: row.bestStreak,
    perfects: row.perfects,
    coins: row.coins,
  }));

  res.json(result);
});

function xpToLevel(xp: number): number {
  for (let lvl = 99; lvl >= 1; lvl--) {
    if (xp >= xpForLevel(lvl)) return lvl;
  }
  return 1;
}

function xpForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += Math.floor(i + 300 * Math.pow(2, i / 7));
  }
  return Math.floor(total / 4 / 130.34);
}

export default router;
