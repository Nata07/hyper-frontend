import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Alert, AlertDescription } from './ui/alert';
import { transactionsApi } from '../services/api';
import type { CreateTransactionRequest, Transaction } from '../types/transaction';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface TransactionFormProps {
  onSuccess: (transaction: Transaction) => void;
}

export function TransactionForm({ onSuccess }: TransactionFormProps) {
  const [formData, setFormData] = useState<CreateTransactionRequest>({
    idempotencyKey: '',
    tenantId: '',
    amount: 0,
    currency: 'BRL',
    metadata: {},
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const transaction = await transactionsApi.create(formData);
      setSuccess(true);
      onSuccess(transaction);
      
      setFormData({
        idempotencyKey: '',
        tenantId: formData.tenantId,
        amount: 0,
        currency: 'BRL',
        metadata: {},
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar transação');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof CreateTransactionRequest, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nova Transação</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="idempotencyKey" className="text-sm font-medium">
              Chave de Idempotência *
            </label>
            <Input
              id="idempotencyKey"
              type="text"
              value={formData.idempotencyKey}
              onChange={(e) => handleChange('idempotencyKey', e.target.value)}
              placeholder="ex: order-12345"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="tenantId" className="text-sm font-medium">
              Tenant ID *
            </label>
            <Input
              id="tenantId"
              type="text"
              value={formData.tenantId}
              onChange={(e) => handleChange('tenantId', e.target.value)}
              placeholder="ex: tenant-123"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Valor *
              </label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleChange('amount', parseFloat(e.target.value))}
                placeholder="0.00"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="currency" className="text-sm font-medium">
                Moeda *
              </label>
              <Input
                id="currency"
                type="text"
                value={formData.currency}
                onChange={(e) => handleChange('currency', e.target.value.toUpperCase())}
                placeholder="BRL"
                maxLength={3}
                required
              />
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-600">
                Transação criada com sucesso!
              </AlertDescription>
            </Alert>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Processando...' : 'Criar Transação'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
