import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Alert, AlertDescription } from './ui/alert';
import { transactionsApi } from '../services/api';
import type { Transaction, PaginatedResponse } from '../types/transaction';
import { AlertCircle, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

interface TransactionListProps {
  refreshTrigger?: number;
}

export function TransactionList({ refreshTrigger }: TransactionListProps) {
  const [tenantId, setTenantId] = useState('');
  const [data, setData] = useState<PaginatedResponse<Transaction> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const fetchTransactions = async () => {
    if (!tenantId.trim()) {
      setError('Informe um Tenant ID para buscar transações');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await transactionsApi.list({ tenantId, page, limit: 10 });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar transações');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tenantId.trim() && refreshTrigger) {
      fetchTransactions();
    }
  }, [refreshTrigger, tenantId]);

  const formatCurrency = (amount: number, currency: string) => {
    if (!currency || currency.length !== 3) {
      return `${amount.toFixed(2)} ${currency || 'N/A'}`;
    }
    try {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: currency,
      }).format(amount);
    } catch {
      return `${amount.toFixed(2)} ${currency}`;
    }
  };

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(new Date(date));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'FAILED':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transações</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            type="text"
            value={tenantId}
            onChange={(e) => setTenantId(e.target.value)}
            placeholder="Informe o Tenant ID"
            onKeyDown={(e) => e.key === 'Enter' && fetchTransactions()}
          />
          <Button onClick={fetchTransactions} disabled={loading}>
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              'Buscar'
            )}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {data && data.data.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            Nenhuma transação encontrada
          </div>
        )}

        {data && data.data.length > 0 && (
          <>
            <div className="space-y-2">
              {data.data.map((transaction) => (
                <div
                  key={transaction.id}
                  className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-lg">
                        {formatCurrency(transaction.amount.amount, transaction.amount.currency)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {transaction.idempotencyKey}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(
                        transaction.status
                      )}`}
                    >
                      {transaction.status}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>ID: {transaction.id}</div>
                    <div>Criado em: {formatDate(transaction.createdAt)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Página {data.meta.page} de {data.meta.totalPages} ({data.meta.total} total)
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1 || loading}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(data.meta.totalPages, p + 1))}
                  disabled={page === data.meta.totalPages || loading}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
