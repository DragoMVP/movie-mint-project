import asyncHandler from "express-async-handler";
import Stripe from "stripe";
import { Show } from "../models/Show.js";
import { normalizeSeatState } from "../utils/seatUtils.js";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export const processPayment = asyncHandler(async (req, res) => {
  const { showId, seatCodes } = req.body;
  const show = await Show.findById(showId).populate("movieId");

  if (!show) {
    res.status(404);
    throw new Error("Show not found");
  }

  const seats = show.seats.map((seat) => normalizeSeatState(seat.toObject(), req.user._id));
  const selectedSeats = seats.filter((seat) => seatCodes.includes(seat.code));

  if (selectedSeats.length !== seatCodes.length) {
    res.status(400);
    throw new Error("Some selected seats are invalid");
  }

  for (const seat of selectedSeats) {
    if (seat.status === "booked") {
      res.status(409);
      throw new Error(`Seat ${seat.code} is already booked`);
    }

    if (
      seat.status === "locked" &&
      (!seat.lockedBy || String(seat.lockedBy) !== String(req.user._id))
    ) {
      res.status(409);
      throw new Error(`Seat ${seat.code} is locked by another user`);
    }
  }

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  if (process.env.PAYMENT_PROVIDER === "stripe" && stripe) {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalPrice * 100,
      currency: "inr",
      metadata: {
        showId,
        seats: seatCodes.join(","),
        userId: String(req.user._id),
      },
    });

    return res.json({
      provider: "stripe",
      clientSecret: paymentIntent.client_secret,
      amount: totalPrice,
    });
  }

  res.json({
    provider: "mock",
    amount: totalPrice,
    paymentReference: `MOCK-${Date.now()}`,
    status: "success",
  });
});
