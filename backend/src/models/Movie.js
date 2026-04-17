import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    duration: { type: Number, required: true },
    genre: [{ type: String, required: true }],
    language: { type: String, default: "English" },
    rating: { type: String, default: "UA 13+" },
    poster: { type: String, required: true },
    banner: { type: String },
    releaseDate: { type: Date },
    featured: { type: Boolean, default: false },
    priceMultiplier: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export const Movie = mongoose.model("Movie", movieSchema);
