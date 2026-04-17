import api from "./api";

export const createBooking = async (payload) => {
  const { data } = await api.post("/bookings", payload);
  return data;
};

export const fetchUserBookings = async () => {
  const { data } = await api.get("/bookings/user");
  return data;
};

export const fetchAllBookings = async () => {
  const { data } = await api.get("/bookings");
  return data;
};
