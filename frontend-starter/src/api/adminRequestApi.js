import api from "./apiClient";

export const getAllRequests = async () => {
  const res = await api.get("/admin/requests");
  return res.data;
};


export const convertRequestToTask = async (requestId, projectId) => {
  const res = await api.post(
    `/admin/requests/${requestId}/convert?project_id=${projectId}`
  );
  return res.data;
};
