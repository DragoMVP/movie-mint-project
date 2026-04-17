import { useEffect, useState } from "react";
import { fetchAnalytics, fetchTheaters, createTheater } from "../../services/adminService";
import { createMovie, deleteMovieById, fetchMovies } from "../../services/movieService";
import { createShow } from "../../services/showService";
import { fetchAllBookings } from "../../services/bookingService";
import { useApp } from "../../context/AppContext";

const defaultMovie = {
  title: "",
  description: "",
  duration: 120,
  genre: "Action,Drama",
  poster: "",
  banner: "",
  language: "English",
  rating: "UA 13+",
};

const AdminDashboardPage = () => {
  const { showToast } = useApp();
  const [analytics, setAnalytics] = useState(null);
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [movieForm, setMovieForm] = useState(defaultMovie);
  const [theaterForm, setTheaterForm] = useState({
    name: "",
    location: "",
    city: "",
    screenName: "Audi 1",
    rows: 10,
    cols: 10,
    basePrice: 250,
  });
  const [showForm, setShowForm] = useState({
    movieId: "",
    theaterId: "",
    screenName: "Audi 1",
    showTime: "",
    rows: 10,
    cols: 10,
    basePrice: 250,
  });

  const loadDashboard = () =>
    Promise.all([fetchAnalytics(), fetchMovies(), fetchTheaters(), fetchAllBookings()])
      .then(([analyticsData, moviesData, theatersData, bookingsData]) => {
        setAnalytics(analyticsData);
        setMovies(moviesData);
        setTheaters(theatersData);
        setBookings(bookingsData);
      })
      .catch((err) => showToast(err.response?.data?.message || err.message, "error"));

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleCreateMovie = async (event) => {
    event.preventDefault();
    try {
      await createMovie({
        ...movieForm,
        genre: movieForm.genre.split(",").map((item) => item.trim()),
      });
      setMovieForm(defaultMovie);
      showToast("Movie added successfully");
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  const handleCreateTheater = async (event) => {
    event.preventDefault();
    try {
      await createTheater({
        name: theaterForm.name,
        location: theaterForm.location,
        city: theaterForm.city,
        screens: [
          {
            name: theaterForm.screenName,
            rows: Number(theaterForm.rows),
            cols: Number(theaterForm.cols),
            basePrice: Number(theaterForm.basePrice),
          },
        ],
      });
      showToast("Theater added successfully");
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  const handleCreateShow = async (event) => {
    event.preventDefault();
    try {
      await createShow({
        ...showForm,
        rows: Number(showForm.rows),
        cols: Number(showForm.cols),
        basePrice: Number(showForm.basePrice),
      });
      showToast("Show created successfully");
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      await deleteMovieById(id);
      showToast("Movie deleted successfully");
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  return (
    <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Admin Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Manage operations, inventory, and revenue</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Bookings", value: analytics?.totalBookings || 0 },
          { label: "Revenue", value: `Rs. ${analytics?.totalRevenue || 0}` },
          { label: "Movies", value: analytics?.moviesCount || 0 },
          { label: "Shows", value: analytics?.showsCount || 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={handleCreateMovie} className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-semibold text-white">Add Movie</h2>
          {Object.entries(movieForm).map(([key, value]) => (
            <input
              key={key}
              type={key === "duration" ? "number" : "text"}
              value={value}
              onChange={(e) => setMovieForm({ ...movieForm, [key]: e.target.value })}
              placeholder={key}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            />
          ))}
          <button className="w-full rounded-full bg-brand-500 px-4 py-3 font-semibold text-white">Save Movie</button>
        </form>

        <form onSubmit={handleCreateTheater} className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-semibold text-white">Add Theater</h2>
          {Object.entries(theaterForm).map(([key, value]) => (
            <input
              key={key}
              type={["rows", "cols", "basePrice"].includes(key) ? "number" : "text"}
              value={value}
              onChange={(e) => setTheaterForm({ ...theaterForm, [key]: e.target.value })}
              placeholder={key}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            />
          ))}
          <button className="w-full rounded-full bg-cyan-500 px-4 py-3 font-semibold text-slate-950">Save Theater</button>
        </form>

        <form onSubmit={handleCreateShow} className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-semibold text-white">Create Show</h2>
          <select
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            value={showForm.movieId}
            onChange={(e) => setShowForm({ ...showForm, movieId: e.target.value })}
            required
          >
            <option value="">Select movie</option>
            {movies.map((movie) => (
              <option key={movie._id} value={movie._id}>
                {movie.title}
              </option>
            ))}
          </select>
          <select
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
            value={showForm.theaterId}
            onChange={(e) => setShowForm({ ...showForm, theaterId: e.target.value })}
            required
          >
            <option value="">Select theater</option>
            {theaters.map((theater) => (
              <option key={theater._id} value={theater._id}>
                {theater.name}
              </option>
            ))}
          </select>
          {["screenName", "showTime", "rows", "cols", "basePrice"].map((key) => (
            <input
              key={key}
              type={key === "showTime" ? "datetime-local" : ["rows", "cols", "basePrice"].includes(key) ? "number" : "text"}
              value={showForm[key]}
              onChange={(e) => setShowForm({ ...showForm, [key]: e.target.value })}
              placeholder={key}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              required
            />
          ))}
          <button className="w-full rounded-full bg-emerald-500 px-4 py-3 font-semibold text-slate-950">Create Show</button>
        </form>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-xl font-semibold text-white">Movie inventory</h2>
        <div className="mt-4 space-y-3">
          {movies.map((movie) => (
            <div key={movie._id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-white">{movie.title}</p>
                <p className="text-sm text-slate-400">{movie.genre?.join(" | ")}</p>
              </div>
              <button
                onClick={() => handleDeleteMovie(movie._id)}
                className="rounded-full border border-rose-400/40 px-4 py-2 text-sm font-semibold text-rose-300"
              >
                Delete
              </button>
            </div>
          ))}
          {!movies.length && <p className="text-slate-400">No movies added yet.</p>}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-xl font-semibold text-white">Recent bookings</h2>
        <div className="mt-4 space-y-3">
          {bookings.slice(0, 8).map((booking) => (
            <div key={booking._id} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-white">
                  {booking.userId?.name} booked {booking.movieId?.title}
                </p>
                <p className="text-sm text-slate-400">
                  {booking.theaterId?.name} | {new Date(booking.createdAt).toLocaleString()}
                </p>
              </div>
              <p className="text-sm text-slate-400">Rs. {booking.totalPrice}</p>
            </div>
          ))}
          {!bookings.length && <p className="text-slate-400">No bookings yet.</p>}
        </div>
      </div>
    </section>
  );
};

export default AdminDashboardPage;
