import { Router } from "express";
import { db } from "@workspace/db";
import { playerStatsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.put("/stats", requireAuth, async (req, res) => {
  const userId = req.user!.userId;
  const { xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed } = req.body as {
    xp?: number; coins?: number; streak?: number; bestStreak?: number;
    perfects?: number; totalWords?: number; hintsUsed?: number;
  };

  await db
    .insert(playerStatsTable)
    .values({ userId, xp: xp ?? 0, coins: coins ?? 0, streak: streak ?? 0, bestStreak: bestStreak ?? 0, perfects: perfects ?? 0, totalWords: totalWords ?? 0, hintsUsed: hintsUsed ?? 0 })
    .onConflictDoUpdate({
      target: playerStatsTable.userId,
      set: {
        xp: xp ?? 0,
        coins: coins ?? 0,
        streak: streak ?? 0,
        bestStreak: bestStreak ?? 0,
        perfects: perfects ?? 0,
        totalWords: totalWords ?? 0,
        hintsUsed: hintsUsed ?? 0,
        updatedAt: new Date(),
      },
    });

  res.json({ ok: true });
});

export default router;
