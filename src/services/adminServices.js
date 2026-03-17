import api from "../api/axiosInstance";

export const adminService = {
  getClinicInfo: async () => {
    const response = await api.get("/admin/clinic");
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get("/admin/users");
    return response.data;
  },

  createUser: async (data) => {
    const response = await api.post("/admin/users", {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    });
    return response.data;
  },
};