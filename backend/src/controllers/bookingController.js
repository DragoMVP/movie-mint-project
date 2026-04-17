import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
import { Booking } from "../models/Booking.js";
import { Show } from "../models/Show.js";
import { normalizeSeatState } from "../utils/seatUtils.js";

const buildBookedSeats = (show, seatCodes, userId) => {
  show.seats = show.seats.map((seat) => normalizeSeatState(seat.toObject ? seat.toObject() : seat));

  const selectedSeats = [];
  for (const code of seatCodes) {
    const seat = show.seats.find((item) => item.code === code);
    if (!seat) {
      throw new Error(`Seat ${code} not found`);
    }

    if (seat.status === "booked") {
      const error = new Error(`Seat ${code} is already booked`);
      error.statusCode = 409;
      throw error;
    }

    if (seat.status === "locked" && String(seat.lockedBy) !== String(userId)) {
      const error = new Error(`Seat ${code} is locked by another user`);
      error.statusCode = 409;
      throw error;
    }

    selectedSeats.push({ code: seat.code, price: seat.price });
  }

  show.seats = show.seats.map((seat) => {
    if (seatCodes.includes(seat.code)) {
      return {
        ...seat,
        status: "booked",
        lockedBy: null,
        lockedUntil: null,
      };
    }

    return seat;
  });

  return selectedSeats;
};

export const createBooking = asyncHandler(async (req, res) => {
  const { showId, seatCodes, paymentReference, paymentMethod = "mock" } = req.body;
  let session = null;
  try {
    session = await mongoose.startSession();
    session.startTransaction();
    const show = await Show.findById(showId).populate("movieId theaterId").session(session);

    if (!show) {
      res.status(404);
      throw new Error("Show not found");
    }

    const selectedSeats = buildBookedSeats(show, seatCodes, req.user._id);

    const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    const [booking] = await Booking.create(
      [
        {
          userId: req.user._id,
          showId: show._id,
          movieId: show.movieId._id,
          theaterId: show.theaterId._id,
          seats: selectedSeats,
          totalPrice,
          paymentStatus: "paid",
          paymentMethod,
          paymentReference,
        },
      ],
      { session }
    );

    await show.save({ session });
    await session.commitTransaction();

    const populatedBooking = await Booking.findById(booking._id)
      .populate("movieId showId theaterId userId", "title showTime name location email");

    res.status(201).json(populatedBooking);
  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }

    const isStandaloneTransactionError =
      error.message?.includes("Transaction numbers are only allowed on a replica set member or mongos");

    if (!isStandaloneTransactionError) {
      if (error.statusCode) {
        res.status(error.statusCode);
      }
      throw error;
    }

    const show = await Show.findById(showId).populate("movieId theaterId");

    if (!show) {
      res.status(404);
      throw new Error("Show not found");
    }

    const selectedSeats = buildBookedSeats(show, seatCodes, req.user._id);
    const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    const booking = await Booking.create({
      userId: req.user._id,
      showId: show._id,
      movieId: show.movieId._id,
      theaterId: show.theaterId._id,
      seats: selectedSeats,
      totalPrice,
      paymentStatus: "paid",
      paymentMethod,
      paymentReference,
    });

    await show.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate("movieId showId theaterId userId", "title showTime name location email");

    res.status(201).json(populatedBooking);
  } finally {
    session?.endSession();
  }
});

export const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id })
    .populate("movieId", "title poster duration")
    .populate("showId", "showTime screenName")
    .populate("theaterId", "name location city")
    .sort({ createdAt: -1 });

  res.json(bookings);
});

export const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find()
    .populate("userId", "name email")
    .populate("movieId", "title")
    .populate("showId", "showTime")
    .populate("theaterId", "name city")
    .sort({ createdAt: -1 });

  res.json(bookings);
});
