import axios, { AxiosError } from 'axios';
import type { Transaction, CreateTransactionRequest, PaginatedResponse, ApiError } from '../types/transaction';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const transactionsApi = {
  async create(data: CreateTransactionRequest): Promise<Transaction> {
    try {
      const response = await api.post<Transaction>('/transactions', data);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  async list(params: {
    tenantId: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Transaction>> {
    try {
      const response = await api.get<PaginatedResponse<Transaction>>('/transactions', {
        params,
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

function handleApiError(error: unknown): Error {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>;
    if (axiosError.response?.data) {
      const apiError = axiosError.response.data;
      if (apiError.errors && apiError.errors.length > 0) {
        return new Error(apiError.errors.map(e => `${e.field}: ${e.message}`).join(', '));
      }
      return new Error(apiError.message || 'Erro ao processar requisição');
    }
    return new Error(axiosError.message || 'Erro de conexão com o servidor');
  }
  return new Error('Erro desconhecido');
}
