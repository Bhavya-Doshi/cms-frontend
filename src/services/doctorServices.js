import api from "../api/axiosInstance";

export const doctorService = {
  getQueue: async () => {
    const response = await api.get("/doctor/queue");
    return response.data;
  },

  addPrescription: async (appointmentId, data) => {
    const response = await api.post(`/prescriptions/${appointmentId}`, data);
    return response.data;
  },

  addReport: async (appointmentId, data) => {
    const response = await api.post(`/reports/${appointmentId}`, data);
    return response.data;
  },
};