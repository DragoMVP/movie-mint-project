import api from "./api";

export const processPayment = async (payload) => {
  const { data } = await api.post("/payment", payload);
  return data;
};
