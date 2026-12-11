import api from '@/api/axios';

export default {
  async getMyProfile() {
    const response = await api.get('/me');
    return response.data;
  }
};
