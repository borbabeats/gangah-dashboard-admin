import api from './api';

// Interfaces - ajuste conforme sua API
export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user?: {
    id: string;
    email: string;
    name?: string;
  };
}

export interface RefreshTokenDto {
  refreshToken: string;
}

class AuthService {
  private basePath = '/auth';

  async login(credentials: LoginDto): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(`${this.basePath}/login`, credentials);
    
    // Store token in localStorage
    if (response.accessToken && typeof window !== 'undefined') {
      localStorage.setItem('token', response.accessToken);
      if (response.refreshToken) {
        localStorage.setItem('refreshToken', response.refreshToken);
      }
    }
    
    return response;
  }

  async refresh(refreshToken: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(`${this.basePath}/refresh`, { refreshToken });
    
    // Update tokens in localStorage
    if (response.accessToken && typeof window !== 'undefined') {
      localStorage.setItem('token', response.accessToken);
      if (response.refreshToken) {
        localStorage.setItem('refreshToken', response.refreshToken);
      }
    }
    
    return response;
  }

  async logout(): Promise<void> {
    await api.post<void>(`${this.basePath}/logout`);
    
    // Clear tokens from localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  }
}

export default new AuthService();
