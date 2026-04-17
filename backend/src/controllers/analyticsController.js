import asyncHandler from "express-async-handler";
import { Booking } from "../models/Booking.js";
import { Movie } from "../models/Movie.js";
import { Show } from "../models/Show.js";
import { Theater } from "../models/Theater.js";

export const getAdminAnalytics = asyncHandler(async (req, res) => {
  const [totalBookings, totalRevenue, moviesCount, showsCount, theatersCount, recentBookings] =
    await Promise.all([
      Booking.countDocuments(),
      Booking.aggregate([
        { $match: { paymentStatus: "paid" } },
        { $group: { _id: null, revenue: { $sum: "$totalPrice" } } },
      ]),
      Movie.countDocuments(),
      Show.countDocuments(),
      Theater.countDocuments(),
      Booking.find()
        .populate("movieId", "title")
        .populate("userId", "name")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

  res.json({
    totalBookings,
    totalRevenue: totalRevenue[0]?.revenue || 0,
    moviesCount,
    showsCount,
    theatersCount,
    recentBookings,
  });
});
