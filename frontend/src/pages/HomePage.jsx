import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useFetch } from "../hooks/useFetch";
import { fetchFeaturedMovies, fetchMovies } from "../services/movieService";
import Loader from "../components/common/Loader";
import SectionHeading from "../components/common/SectionHeading";
import MovieCard from "../components/common/MovieCard";

const HomePage = () => {
  const featured = useFetch(fetchFeaturedMovies, []);
  const movies = useFetch(fetchMovies, []);

  return (
    <div>
      <section className="bg-hero-gradient">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-flex rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-400">
              Live movie discovery and seat booking
            </span>
            <h1 className="max-w-3xl text-5xl font-black leading-tight text-white md:text-6xl">
              Book blockbusters with a premium OTT-style cinema experience.
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Explore new releases, compare theaters, select exact seats, and finish checkout in a polished,
              production-ready booking flow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/movies" className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-glow">
                Explore Movies
              </Link>
              <Link to="/register" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white">
                Create Account
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tonight's Pulse</p>
            {featured.loading ? (
              <Loader label="Loading featured titles..." />
            ) : (
              featured.data.slice(0, 2).map((movie) => (
                <div key={movie._id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                  <img src={movie.banner || movie.poster} alt={movie.title} className="h-44 w-full rounded-2xl object-cover" />
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
                      <p className="text-sm text-slate-400">{movie.genre.join(" | ")}</p>
                    </div>
                    <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-300">{movie.rating}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trending Now"
          title="Movies audiences are booking right now"
          description="A responsive grid designed for modern ticket discovery."
        />
        {movies.loading ? (
          <Loader label="Loading movies..." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {movies.data.slice(0, 8).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
