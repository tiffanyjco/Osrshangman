import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import leaderboardRouter from "./leaderboard.js";
import statsRouter from "./stats.js";
import achievementsRouter from "./achievements.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(leaderboardRouter);
router.use(statsRouter);
router.use(achievementsRouter);

export default router;
