import { useFetch } from "../hooks/useFetch";
import { fetchMovies } from "../services/movieService";
import Loader from "../components/common/Loader";
import SectionHeading from "../components/common/SectionHeading";
import MovieCard from "../components/common/MovieCard";

const MoviesPage = () => {
  const { data, loading, error } = useFetch(fetchMovies, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Catalog"
        title="Browse all movies"
        description="View detailed information, running time, genre, and available shows."
      />
      {loading && <Loader label="Loading movie catalog..." />}
      {error && <p className="text-rose-400">{error}</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MoviesPage;
