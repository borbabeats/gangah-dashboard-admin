import api from './api';
import { PaginatedResponse } from './types';

// Interfaces - ajuste conforme sua API
export interface Location {
  latitude: string;
  longitude: string;
  address: string;
  locationName: string;
}

export interface Price {
  cents: number;
}

export interface Event {
  id: string;
  createdAt: string;
  updatedAt: string;
  _title: string;
  _moduleNumber: number;
  _description?: string;
  _coverImageUrl?: string;
  _location: Location;
  _startsAt: string;
  _endsAt: string;
  _capacity: number;
  _price: Price;
  _qrSecret: string;
  _checkinRadiusMeters: number;
}

export interface CreateEventDto {
  _title: string;
  _moduleNumber: number;
  _description?: string;
  _coverImageUrl?: string;
  _location: Location;
  _startsAt: string;
  _endsAt: string;
  _capacity: number;
  _price: Price;
  _checkinRadiusMeters: number;
}

export interface UpdateEventDto {
  _title?: string;
  _moduleNumber?: number;
  _description?: string;
  _coverImageUrl?: string;
  _location?: Location;
  _startsAt?: string;
  _endsAt?: string;
  _capacity?: number;
  _price?: Price;
  _checkinRadiusMeters?: number;
}

class EventsService {
  private basePath = '/events';

  async getAll(params?: any): Promise<PaginatedResponse<Event>> {
    return api.get<PaginatedResponse<Event>>(this.basePath, params);
  }

  async getById(id: string): Promise<Event> {
    return api.get<Event>(`${this.basePath}/${id}`);
  }

  async create(data: CreateEventDto): Promise<Event> {
    return api.post<Event>(this.basePath, data);
  }

  async update(id: string, data: UpdateEventDto): Promise<Event> {
    return api.put<Event>(`${this.basePath}/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    return api.delete<void>(`${this.basePath}/${id}`);
  }
}

export default new EventsService();
