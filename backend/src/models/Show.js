import mongoose from "mongoose";

const seatSchema = new mongoose.Schema(
  {
    code: { type: String, required: true },
    row: { type: String, required: true },
    number: { type: Number, required: true },
    type: { type: String, enum: ["premium", "standard", "economy"], default: "standard" },
    price: { type: Number, required: true },
    status: { type: String, enum: ["available", "locked", "booked"], default: "available" },
    lockedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    lockedUntil: { type: Date, default: null },
  },
  { _id: false }
);

const showSchema = new mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },
    theaterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Theater",
      required: true,
    },
    screenName: { type: String, required: true },
    showTime: { type: Date, required: true },
    seatLayout: {
      rows: { type: Number, default: 10 },
      cols: { type: Number, default: 10 },
    },
    seats: [seatSchema],
    status: {
      type: String,
      enum: ["scheduled", "running", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

showSchema.index({ showTime: 1 });

export const Show = mongoose.model("Show", showSchema);
