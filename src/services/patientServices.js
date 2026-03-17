import api from "../api/axiosInstance";

export const patientService = {
  bookAppointment: async (data) => {
    const response = await api.post("/appointments", data);
    return response.data;
  },

  getMyAppointments: async () => {
    const response = await api.get("/appointments/my");
    return response.data;
  },

  getAppointmentById: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  getMyPrescriptions: async () => {
    const response = await api.get("/prescriptions/my");
    return response.data;
  },

  getMyReports: async () => {
    const response = await api.get("/reports/my");
    return response.data;
  },
};