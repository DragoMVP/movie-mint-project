import asyncHandler from "express-async-handler";
import { Theater } from "../models/Theater.js";

export const getTheaters = asyncHandler(async (req, res) => {
  const theaters = await Theater.find().sort({ createdAt: -1 });
  res.json(theaters);
});

export const createTheater = asyncHandler(async (req, res) => {
  const theater = await Theater.create(req.body);
  res.status(201).json(theater);
});
