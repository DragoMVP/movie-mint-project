import express from "express";
import { getAdminAnalytics } from "../controllers/analyticsController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, getAdminAnalytics);

export default router;
