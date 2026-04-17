import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Movie } from "../models/Movie.js";
import { Show } from "../models/Show.js";
import { Theater } from "../models/Theater.js";
import { User } from "../models/User.js";
import { createSeatLayout } from "../utils/seatUtils.js";

dotenv.config();

const seed = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    Movie.deleteMany(),
    Theater.deleteMany(),
    Show.deleteMany(),
  ]);

  const [admin, user] = await User.create([
    {
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    },
    {
      name: "Movie Lover",
      email: "user@example.com",
      password: "user123",
      role: "user",
    },
  ]);

  const [movie] = await Movie.create([
    {
      title: "Galactic Horizons",
      description: "A space-faring survival thriller built for the big screen.",
      duration: 148,
      genre: ["Sci-Fi", "Adventure"],
      language: "English",
      rating: "UA 13+",
      poster:
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80",
      banner:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80",
      featured: true,
      priceMultiplier: 1.2,
    },
  ]);

  const [theater] = await Theater.create([
    {
      name: "CineMax Prime",
      location: "MG Road",
      city: "Bengaluru",
      screens: [{ name: "Audi 1", rows: 10, cols: 10, basePrice: 250 }],
    },
  ]);

  await Show.create({
    movieId: movie._id,
    theaterId: theater._id,
    screenName: "Audi 1",
    showTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    seatLayout: { rows: 10, cols: 10 },
    seats: createSeatLayout(10, 10, 250).map((seat) => ({
      ...seat,
      price: Math.round(seat.price * movie.priceMultiplier),
    })),
  });

  console.log("Seed complete", {
    adminEmail: admin.email,
    userEmail: user.email,
  });
  await mongoose.connection.close();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
