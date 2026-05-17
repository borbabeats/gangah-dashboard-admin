import api from './api';
import { PaginatedResponse } from './types';

// Interfaces - ajuste conforme sua API
export interface Registration {
  id: string;
  createdAt: string;
  updatedAt: string;
  _eventId: string;
  _userId?: string;
  _status: 'pending' | 'confirmed' | 'rejected' | 'cancelled';
}

export interface CreateRegistrationDto {
  _eventId: string;
  _userId?: string;
}

class RegistrationsService {
  private basePath = '/registrations';

  async getAll(params?: any): Promise<PaginatedResponse<Registration>> {
    return api.get<PaginatedResponse<Registration>>(this.basePath, params);
  }

  async getById(id: string): Promise<Registration> {
    return api.get<Registration>(`${this.basePath}/${id}`);
  }

  async create(data: CreateRegistrationDto): Promise<Registration> {
    return api.post<Registration>(this.basePath, data);
  }

  async confirm(id: string): Promise<Registration> {
    return api.patch<Registration>(`${this.basePath}/${id}/confirm`);
  }

  async reject(id: string): Promise<Registration> {
    return api.patch<Registration>(`${this.basePath}/${id}/reject`);
  }

  async cancel(id: string): Promise<Registration> {
    return api.patch<Registration>(`${this.basePath}/${id}/cancel`);
  }
}

export default new RegistrationsService();
