import express from "express";
import {
  createBooking,
  getAllBookings,
  getUserBookings,
} from "../controllers/bookingController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, createBooking).get(protect, adminOnly, getAllBookings);
router.get("/user", protect, getUserBookings);

export default router;
