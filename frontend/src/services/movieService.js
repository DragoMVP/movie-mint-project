import api from "./api";

export const fetchMovies = async () => {
  const { data } = await api.get("/movies");
  return data;
};

export const fetchFeaturedMovies = async () => {
  const { data } = await api.get("/movies?featured=true");
  return data;
};

export const fetchMovieById = async (id) => {
  const { data } = await api.get(`/movies/${id}`);
  return data;
};

export const createMovie = async (payload) => {
  const { data } = await api.post("/movies", payload);
  return data;
};

export const deleteMovieById = async (id) => {
  const { data } = await api.delete(`/movies/${id}`);
  return data;
};
