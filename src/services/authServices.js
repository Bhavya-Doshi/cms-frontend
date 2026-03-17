import api from '../api/axiosInstance';

export const authService = {
     getUser: async () => {
    const response = await api.get('/auth');
    return response.data;
  },
   addUser: async (data) => {
    console.log(data);
    
    const response = await api.post('/auth', data);
    console.log(response);
    
    return response.data;
  },
}