import api from './api';
import { PaginatedResponse } from './types';

export interface Product {
  id: string;
  createdAt: string;
  updatedAt: string;
  _name: string;
  _description?: string;
  _category: string;
  _price_cents: number;
  _imageUrl?: string;
  _inStock: boolean;
  message?: string;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  category: string;
  price_cents: number;
  image_url?: string;
  inStock: boolean;
}

export interface UpdateProductDto {
  _name?: string;
  _description?: string;
  _category?: string;
  _price_cents?: number;
  _imageUrl?: string;
  _inStock?: boolean;
}

class ProductsService {
  private basePath = '/products';

  async getAll(params?: any): Promise<PaginatedResponse<Product>> {
    return api.get<PaginatedResponse<Product>>(this.basePath, params);
  }

  async getById(id: string): Promise<Product> {
    return api.get<Product>(`${this.basePath}/${id}`);
  }

  async create(data: CreateProductDto): Promise<Product> {
    return api.post<Product>(this.basePath, data);
  }

  async update(id: string, data: UpdateProductDto): Promise<Product> {
    return api.put<Product>(`${this.basePath}/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    return api.delete<void>(`${this.basePath}/${id}`);
  }
}

export default new ProductsService();
