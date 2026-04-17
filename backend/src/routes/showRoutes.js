import express from "express";
import {
  createShow,
  getShowSeats,
  getShows,
  lockSeats,
} from "../controllers/showController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(getShows).post(protect, adminOnly, createShow);
router.get("/:id/seats", protect, getShowSeats);
router.post("/:id/seats/lock", protect, lockSeats);

export default router;
