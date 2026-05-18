import { Router } from "express";
import { db } from "@workspace/db";
import { achievementsEarnedTable } from "@workspace/db/schema";
import { eq, and, inArray } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/achievements", requireAuth, async (req, res) => {
  const userId = req.user!.userId;
  const { keys } = req.body as { keys?: string[] };
  if (!keys || keys.length === 0) { res.json({ ok: true }); return; }

  const existing = await db
    .select({ achievementKey: achievementsEarnedTable.achievementKey })
    .from(achievementsEarnedTable)
    .where(and(eq(achievementsEarnedTable.userId, userId), inArray(achievementsEarnedTable.achievementKey, keys)));

  const existingKeys = new Set(existing.map(e => e.achievementKey));
  const newKeys = keys.filter(k => !existingKeys.has(k));

  if (newKeys.length > 0) {
    await db.insert(achievementsEarnedTable).values(newKeys.map(k => ({ userId, achievementKey: k })));
  }

  res.json({ ok: true, inserted: newKeys });
});

export default router;
