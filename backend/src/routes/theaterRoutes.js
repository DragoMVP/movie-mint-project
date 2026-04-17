import express from "express";
import { createTheater, getTheaters } from "../controllers/theaterController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(getTheaters).post(protect, adminOnly, createTheater);

export default router;
