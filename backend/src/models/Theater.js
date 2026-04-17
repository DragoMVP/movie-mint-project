import mongoose from "mongoose";

const theaterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    city: { type: String, required: true },
    screens: [
      {
        name: { type: String, required: true },
        rows: { type: Number, default: 10 },
        cols: { type: Number, default: 10 },
        basePrice: { type: Number, default: 250 },
      },
    ],
  },
  { timestamps: true }
);

export const Theater = mongoose.model("Theater", theaterSchema);
