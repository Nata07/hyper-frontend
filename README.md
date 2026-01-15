# Frontend - Sistema de Transações

Interface web para gerenciamento de transações financeiras com idempotência.

## 🚀 Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **TailwindCSS** - Estilização
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones

## 📋 Funcionalidades

- ✅ Criar transações financeiras
- ✅ Listar transações por tenant
- ✅ Validação de formulários
- ✅ Tratamento de erros visual
- ✅ Feedback de sucesso/erro
- ✅ Paginação de resultados
- ✅ Interface responsiva

## 🛠️ Setup Local

### Pré-requisitos

- Node.js 20 LTS
- Backend rodando em `http://localhost:3000`

### Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env

# Iniciar em modo desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes UI base (Card, Button, Input, Alert)
│   ├── TransactionForm.tsx
│   └── TransactionList.tsx
├── services/           # Serviços de API
│   └── api.ts
├── types/              # Definições TypeScript
│   └── transaction.ts
├── lib/                # Utilitários
│   └── utils.ts
├── App.tsx             # Componente principal
├── main.tsx            # Entry point
└── index.css           # Estilos globais (TailwindCSS)
```

## 🎨 Componentes

### TransactionForm
Formulário para criar novas transações com validação.

**Props:**
- `onSuccess: () => void` - Callback após criação bem-sucedida

**Campos:**
- Chave de Idempotência (obrigatório)
- Tenant ID (obrigatório)
- Valor (obrigatório, numérico)
- Moeda (obrigatório, 3 caracteres)

### TransactionList
Lista paginada de transações filtradas por tenant.

**Props:**
- `refreshTrigger?: number` - Trigger para atualizar lista

**Funcionalidades:**
- Busca por Tenant ID
- Paginação (10 itens por página)
- Formatação de moeda e data
- Status visual (PENDING, COMPLETED, FAILED)

## 🔌 Integração com Backend

O frontend consome a API REST do backend:

**Endpoints utilizados:**
- `POST /api/v1/transactions` - Criar transação
- `GET /api/v1/transactions?tenantId={id}&page={n}&limit={n}` - Listar transações

**Configuração:**
```env
VITE_API_URL=http://localhost:3000/api/v1
```

## 🎯 Decisões de Arquitetura

### Separação de Responsabilidades
- **Componentes UI** (`ui/`) - Componentes reutilizáveis sem lógica de negócio
- **Componentes de Domínio** - Lógica específica de transações
- **Serviços** - Comunicação com API isolada
- **Types** - Contratos de dados centralizados

### Tratamento de Erros
- Erros de API são capturados e exibidos de forma amigável
- Validação de campos no frontend antes de enviar
- Feedback visual imediato (sucesso/erro)

### UX/UI
- Design limpo e minimalista (foco na funcionalidade)
- Feedback visual claro para todas as ações
- Estados de loading explícitos
- Mensagens de erro descritivas

### Performance
- Componentes otimizados com React 19
- Vite para build rápido
- TailwindCSS com purge automático
- Lazy loading de ícones

## 🧪 Como Testar

1. **Criar transação:**
   - Preencher formulário
   - Verificar mensagem de sucesso
   - Confirmar atualização automática da lista

2. **Idempotência:**
   - Usar mesma chave de idempotência
   - Verificar que não duplica

3. **Listagem:**
   - Buscar por tenant existente
   - Verificar paginação
   - Testar formatação de valores

4. **Erros:**
   - Enviar formulário incompleto
   - Buscar tenant inexistente
   - Desligar backend e verificar mensagem de erro

## 📝 Notas

- Interface focada em simplicidade e clareza
- Prioriza feedback visual sobre design elaborado
- Código organizado para fácil manutenção e evolução
