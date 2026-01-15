import { useState } from 'react';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTransactionCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Sistema de Transações
          </h1>
          <p className="text-muted-foreground">
            Gerenciamento de transações financeiras com idempotência
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TransactionForm onSuccess={handleTransactionCreated} />
          <TransactionList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
}

export default App;
