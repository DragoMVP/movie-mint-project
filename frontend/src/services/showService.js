import api from "./api";

export const fetchShows = async (movieId) => {
  const { data } = await api.get(movieId ? `/shows?movieId=${movieId}` : "/shows");
  return data;
};

export const fetchShowSeats = async (showId) => {
  const { data } = await api.get(`/shows/${showId}/seats`);
  return data;
};

export const lockSeats = async (showId, seatCodes) => {
  const { data } = await api.post(`/shows/${showId}/seats/lock`, { seatCodes });
  return data;
};

export const createShow = async (payload) => {
  const { data } = await api.post("/shows", payload);
  return data;
};
