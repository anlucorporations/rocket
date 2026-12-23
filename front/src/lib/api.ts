import axios, { AxiosInstance } from 'axios';

export interface Customer {
  id?: number;
  company_name: string;
  contact_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
}

export interface CustomersResponse {
  customers: Customer[];
  total: number;
  page: number;
  limit: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const customersApi = {
  list: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: string;
    order?: string;
  }) => api.get<Customer[]>('/customers', { params }),

  get: (id: number) => api.get<Customer>(`/customers/${id}`),

  create: (data: Customer) => api.post<Customer>('/customers', data),

  update: (id: number, data: Customer) => api.put<Customer>(`/customers/${id}`, data),

  delete: (id: number) => api.delete(`/customers/${id}`),
};
