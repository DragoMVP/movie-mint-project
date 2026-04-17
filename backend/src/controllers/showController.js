import asyncHandler from "express-async-handler";
import { Show } from "../models/Show.js";
import { Movie } from "../models/Movie.js";
import { Theater } from "../models/Theater.js";
import { createSeatLayout, normalizeSeatState } from "../utils/seatUtils.js";

const releaseExpiredLocks = (show) => {
  show.seats = show.seats.map((seat) => {
    const normalized = normalizeSeatState(seat.toObject ? seat.toObject() : seat);
    return normalized.status === "selected"
      ? { ...normalized, status: "locked" }
      : normalized;
  });
};

export const getShows = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.movieId) {
    filter.movieId = req.query.movieId;
  }

  const shows = await Show.find(filter)
    .populate("movieId")
    .populate("theaterId")
    .sort({ showTime: 1 });

  res.json(shows);
});

export const createShow = asyncHandler(async (req, res) => {
  const { movieId, theaterId, screenName, showTime, rows, cols, basePrice } = req.body;
  const movie = await Movie.findById(movieId);
  const theater = await Theater.findById(theaterId);

  if (!movie || !theater) {
    res.status(400);
    throw new Error("Movie or theater not found");
  }

  const seats = createSeatLayout(rows, cols, basePrice).map((seat) => ({
    ...seat,
    price: Math.round(seat.price * movie.priceMultiplier),
  }));

  const show = await Show.create({
    movieId,
    theaterId,
    screenName,
    showTime,
    seatLayout: { rows, cols },
    seats,
  });

  res.status(201).json(show);
});

export const getShowSeats = asyncHandler(async (req, res) => {
  const show = await Show.findById(req.params.id).populate("movieId theaterId");
  if (!show) {
    res.status(404);
    throw new Error("Show not found");
  }

  releaseExpiredLocks(show);
  await show.save();

  const userId = req.user?._id;
  const seats = show.seats.map((seat) =>
    normalizeSeatState(seat.toObject ? seat.toObject() : seat, userId)
  );

  res.json({
    _id: show._id,
    movie: show.movieId,
    theater: show.theaterId,
    showTime: show.showTime,
    screenName: show.screenName,
    seatLayout: show.seatLayout,
    seats,
  });
});

export const lockSeats = asyncHandler(async (req, res) => {
  const { seatCodes } = req.body;
  const lockMinutes = Number(process.env.SEAT_LOCK_MINUTES || 10);
  const lockUntil = new Date(Date.now() + lockMinutes * 60 * 1000);
  const show = await Show.findById(req.params.id);

  if (!show) {
    res.status(404);
    throw new Error("Show not found");
  }

  releaseExpiredLocks(show);

  for (const seatCode of seatCodes) {
    const seat = show.seats.find((item) => item.code === seatCode);
    if (!seat || seat.status === "booked") {
      res.status(400);
      throw new Error(`Seat ${seatCode} is not available`);
    }

    if (seat.status === "locked" && String(seat.lockedBy) !== String(req.user._id)) {
      res.status(409);
      throw new Error(`Seat ${seatCode} is currently locked by another user`);
    }
  }

  show.seats = show.seats.map((seat) => {
    if (seatCodes.includes(seat.code)) {
      return {
        ...seat.toObject(),
        status: "locked",
        lockedBy: req.user._id,
        lockedUntil: lockUntil,
      };
    }

    if (String(seat.lockedBy) === String(req.user._id) && seat.status === "locked") {
      return {
        ...seat.toObject(),
        status: "available",
        lockedBy: null,
        lockedUntil: null,
      };
    }

    return seat;
  });

  await show.save();

  res.json({
    message: "Seats locked successfully",
    seatCodes,
    lockedUntil: lockUntil,
  });
});
