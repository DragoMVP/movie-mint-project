import express from "express";
import {
  createMovie,
  deleteMovie,
  getMovieById,
  getMovies,
  updateMovie,
} from "../controllers/movieController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(getMovies).post(protect, adminOnly, createMovie);
router.route("/:id").get(getMovieById).put(protect, adminOnly, updateMovie).delete(protect, adminOnly, deleteMovie);

export default router;
