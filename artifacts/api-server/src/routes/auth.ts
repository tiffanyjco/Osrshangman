import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, playerStatsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { generateSalt, hashPassword, verifyPassword } from "../lib/crypto.js";
import { signToken } from "../lib/jwt.js";

const router = Router();

const SECRET = () => process.env.SESSION_SECRET ?? "fallback_secret";

async function getOrCreateStats(userId: number) {
  const existing = await db.select().from(playerStatsTable).where(eq(playerStatsTable.userId, userId)).limit(1);
  if (existing.length > 0) return existing[0];
  const created = await db.insert(playerStatsTable).values({ userId }).returning();
  return created[0];
}

router.post("/auth/register", async (req, res) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password) { res.status(400).json({ error: "Username and password required" }); return; }
  if (username.length < 2 || username.length > 20) { res.status(400).json({ error: "Username must be 2-20 characters" }); return; }
  if (password.length < 4) { res.status(400).json({ error: "Password must be at least 4 characters" }); return; }

  const existing = await db.select().from(usersTable).where(eq(usersTable.username, username.toLowerCase())).limit(1);
  if (existing.length > 0) { res.status(409).json({ error: "Username already taken" }); return; }

  const salt = generateSalt();
  const passwordHash = hashPassword(password, salt);
  const [user] = await db.insert(usersTable).values({ username: username.toLowerCase(), passwordHash, salt }).returning();
  const stats = await getOrCreateStats(user.id);

  const token = signToken({ userId: user.id, username: user.username }, SECRET());
  res.json({
    token,
    user: { id: user.id, username: user.username },
    stats: { xp: stats.xp, coins: stats.coins, streak: stats.streak, bestStreak: stats.bestStreak, perfects: stats.perfects, totalWords: stats.totalWords, hintsUsed: stats.hintsUsed },
    achievements: [],
  });
});

router.post("/auth/login", async (req, res) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password) { res.status(400).json({ error: "Username and password required" }); return; }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.username, username.toLowerCase())).limit(1);
  if (!user) { res.status(401).json({ error: "Invalid username or password" }); return; }
  if (!verifyPassword(password, user.salt, user.passwordHash)) { res.status(401).json({ error: "Invalid username or password" }); return; }

  const stats = await getOrCreateStats(user.id);

  const { achievementsEarnedTable } = await import("@workspace/db/schema");
  const earned = await db.select().from(achievementsEarnedTable).where(eq(achievementsEarnedTable.userId, user.id));

  const token = signToken({ userId: user.id, username: user.username }, SECRET());
  res.json({
    token,
    user: { id: user.id, username: user.username },
    stats: { xp: stats.xp, coins: stats.coins, streak: stats.streak, bestStreak: stats.bestStreak, perfects: stats.perfects, totalWords: stats.totalWords, hintsUsed: stats.hintsUsed },
    achievements: earned.map(e => e.achievementKey),
  });
});

export default router;
