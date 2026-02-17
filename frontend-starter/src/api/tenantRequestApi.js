import api from "./apiClient";

export const createTenantRequest = async (data) => {
  const res = await api.post("/requests", data);
  return res.data;
};

export const getMyRequests = async () => {
  const res = await api.get("/requests");
  return res.data;
};
