import api from "./api";

export const fetchAnalytics = async () => {
  const { data } = await api.get("/analytics");
  return data;
};

export const fetchTheaters = async () => {
  const { data } = await api.get("/theaters");
  return data;
};

export const createTheater = async (payload) => {
  const { data } = await api.post("/theaters", payload);
  return data;
};
