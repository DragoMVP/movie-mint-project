import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10">
    <div className="aspect-[3/4] overflow-hidden">
      <img
        src={movie.poster}
        alt={movie.title}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
    <div className="space-y-3 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
          <p className="text-sm text-slate-400">{movie.genre?.join(" | ")}</p>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">{movie.duration}m</span>
      </div>
      <Link
        to={`/movies/${movie._id}`}
        className="inline-flex rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white"
      >
        View Details
      </Link>
    </div>
  </article>
);

export default MovieCard;
