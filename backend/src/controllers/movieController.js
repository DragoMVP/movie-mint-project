import asyncHandler from "express-async-handler";
import { Movie } from "../models/Movie.js";

export const getMovies = asyncHandler(async (req, res) => {
  const { featured } = req.query;
  const filter = featured ? { featured: featured === "true" } : {};
  const movies = await Movie.find(filter).sort({ createdAt: -1 });
  res.json(movies);
});

export const getMovieById = asyncHandler(async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) {
    res.status(404);
    throw new Error("Movie not found");
  }

  res.json(movie);
});

export const createMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json(movie);
});

export const updateMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!movie) {
    res.status(404);
    throw new Error("Movie not found");
  }

  res.json(movie);
});

export const deleteMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) {
    res.status(404);
    throw new Error("Movie not found");
  }

  await movie.deleteOne();
  res.json({ message: "Movie deleted successfully" });
});
