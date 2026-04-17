import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchMovieById } from "../services/movieService";
import { fetchShows } from "../services/showService";
import Loader from "../components/common/Loader";

const MovieDetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchMovieById(id), fetchShows(id)])
      .then(([movieResponse, showResponse]) => {
        setMovie(movieResponse);
        setShows(showResponse);
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Loading movie details..." />;
  if (error) return <p className="mx-auto max-w-7xl px-4 py-12 text-rose-400">{error}</p>;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div
        className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(2,6,23,0.95), rgba(2,6,23,0.55)), url(${movie.banner || movie.poster})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="grid gap-8 p-8 lg:grid-cols-[300px_1fr] lg:p-10">
          <img src={movie.poster} alt={movie.title} className="h-full w-full rounded-3xl object-cover" />
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Movie Details</p>
            <h1 className="text-4xl font-black text-white">{movie.title}</h1>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full bg-white/10 px-3 py-2">{movie.duration} min</span>
              <span className="rounded-full bg-white/10 px-3 py-2">{movie.rating}</span>
              <span className="rounded-full bg-white/10 px-3 py-2">{movie.language}</span>
              <span className="rounded-full bg-white/10 px-3 py-2">{movie.genre.join(" | ")}</span>
            </div>
            <p className="max-w-3xl text-slate-300">{movie.description}</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 text-2xl font-bold text-white">Available Shows</h2>
        <div className="grid gap-4">
          {shows.map((show) => (
            <div key={show._id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{show.theaterId?.name}</p>
                <p className="text-sm text-slate-400">
                  {show.theaterId?.location}, {show.theaterId?.city} | {show.screenName}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-sm text-slate-300">{new Date(show.showTime).toLocaleString()}</p>
                <Link to={`/shows/${show._id}/seats`} className="rounded-full bg-brand-500 px-5 py-2 font-semibold text-white">
                  Select Seats
                </Link>
              </div>
            </div>
          ))}
          {!shows.length && <p className="text-slate-400">No shows scheduled yet.</p>}
        </div>
      </div>
    </section>
  );
};

export default MovieDetailsPage;
