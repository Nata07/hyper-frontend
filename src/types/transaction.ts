export interface Transaction {
  id: string;
  idempotencyKey: string;
  tenantId: string;
  amount: {
    amount: number;
    currency: string;
  };
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTransactionRequest {
  idempotencyKey: string;
  tenantId: string;
  amount: number;
  currency: string;
  metadata?: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  correlationId: string;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
