import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, playerStatsTable, achievementsEarnedTable } from "@workspace/db/schema";
import { eq, desc, sql } from "drizzle-orm";

const router = Router();

// New XP formula – matches the frontend xp.ts
function xpToLevel(xp: number): number {
  const table: number[] = [0];
  for (let lv = 2; lv <= 99; lv++) {
    let v: number;
    if (lv <= 10)      v = lv - 1;
    else if (lv <= 25) v = 9  + (lv - 10) * 5;
    else if (lv <= 50) v = 84 + (lv - 25) * 15;
    else if (lv <= 70) v = 459 + (lv - 50) * 100;
    else if (lv <= 90) v = 2459 + (lv - 70) * 250;
    else               v = 7459 + (lv - 90) * 300;
    table.push(v);
  }
  for (let i = table.length - 1; i >= 0; i--) {
    if (xp >= table[i]) return i + 1;
  }
  return 1;
}

router.get("/leaderboard", async (_req, res) => {
  const rows = await db
    .select({
      username:     usersTable.username,
      xp:           playerStatsTable.xp,
      coins:        playerStatsTable.coins,
      streak:       playerStatsTable.streak,
      bestStreak:   playerStatsTable.bestStreak,
      perfects:     playerStatsTable.perfects,
      totalWords:   playerStatsTable.totalWords,
      achievementsCount: sql<number>`(
        SELECT COUNT(*) FROM ${achievementsEarnedTable}
        WHERE ${achievementsEarnedTable.userId} = ${playerStatsTable.userId}
      )`.as('achievements_count'),
    })
    .from(playerStatsTable)
    .innerJoin(usersTable, eq(playerStatsTable.userId, usersTable.id))
    .orderBy(desc(playerStatsTable.xp))
    .limit(100); // fetch 100, client picks top 30 per tab

  const result = rows.map((row, i) => ({
    rank:             i + 1,
    username:         row.username,
    level:            xpToLevel(row.xp),
    xp:               row.xp,
    streak:           row.streak,
    bestStreak:       row.bestStreak,
    perfects:         row.perfects,
    coins:            row.coins,
    achievementsCount: Number(row.achievementsCount),
  }));

  res.json(result);
});

export default router;
