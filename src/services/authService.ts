import apiClient from './api';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  signup: async (username: string, email: string, password: string): Promise<AuthUser> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/signup', { 
      username, 
      email, 
      password 
    });
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data.user;
  },

  login: async (username: string, password: string): Promise<AuthUser> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', { 
      username, 
      password 
    });
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data.user;
  },

  refreshToken: async (): Promise<RefreshResponse> => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    const { data } = await apiClient.post<RefreshResponse>('/auth/refresh', { 
      refreshToken 
    });
    
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data;
  },

  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      try {
        await apiClient.post('/auth/logout', { refreshToken });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  getStoredAccessToken: (): string | null => {
    return localStorage.getItem('accessToken');
  },

  getStoredRefreshToken: (): string | null => {
    return localStorage.getItem('refreshToken');
  }
};
