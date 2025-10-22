import { apiService } from './api';

export const authService = {
  async login(email, password) {
    return await apiService.post('/auth/login', { email, password });
  },

  async verifyToken(token) {
    const response = await fetch(`${apiService.baseURL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      throw new Error('Token inválido');
    }
    
    return await response.json();
  }
};