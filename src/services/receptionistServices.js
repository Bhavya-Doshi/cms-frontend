import api from "../api/axiosInstance";

export const receptionistService = {
  getQueueByDate: async (date) => {
    const response = await api.get(`/queue?date=${date}`);
    return response.data;
  },

  updateQueueStatus: async (id, data) => {
    const response = await api.patch(`/queue/${id}`, data);
    return response.data;
  },
};