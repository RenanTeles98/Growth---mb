# Growth OS - Sistema Operacional de Growth Marketing

Plataforma completa para planejamento, execução e análise de estratégias de Growth Marketing.

## 🚀 Visão Geral

Growth OS é uma aplicação web moderna que centraliza todas as operações de growth marketing em um único lugar:

- **🔐 Autenticação** - Sistema seguro com JWT
- **📅 Calendário de Conteúdo** - Planeje e agende publicações em redes sociais
- **🧪 Laboratório de Experimentação** - Crie hipóteses e rode experimentos científicos
- **💰 Tráfego Pago** - Gerencie campanhas de anúncios (em desenvolvimento)
- **📊 Insights** - Analytics consolidados (em desenvolvimento)

## 🛠️ Stack Tecnológica

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hooks**

### Backend
- **NestJS**
- **Prisma ORM**
- **PostgreSQL** (Supabase)
- **JWT Authentication**
- **bcrypt** para hash de senhas

## 📁 Estrutura do Projeto

```
Growth - mb/
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── auth/           # Módulo de autenticação
│   │   ├── lab/            # Módulo de experimentação
│   │   ├── organic/        # Módulo de conteúdo orgânico
│   │   ├── paid/           # Módulo de tráfego pago
│   │   └── prisma/         # Configuração Prisma
│   └── prisma/
│       └── schema.prisma   # Schema do banco de dados
│
└── frontend/               # App Next.js
    ├── src/
    │   ├── app/            # Pages (App Router)
    │   │   ├── auth/       # Login/Registro
    │   │   ├── lab/        # Laboratório
    │   │   ├── organic/    # Calendário
    │   │   ├── paid/       # Tráfego pago
    │   │   └── insights/   # Analytics
    │   ├── components/     # Componentes reutilizáveis
    │   │   └── ui/         # Design system
    │   └── lib/            # Utilitários (API, Auth)
    └── public/             # Assets estáticos
```

## 🚦 Como Rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta no Supabase (banco de dados)

### 1. Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
# Crie um arquivo .env com:
DATABASE_URL="postgresql://..."
JWT_SECRET="sua-chave-secreta"

# Rodar migrações
npx prisma db push

# Iniciar servidor
npm run start:dev
```

Backend rodará em: `http://localhost:3001`

### 2. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Frontend rodará em: `http://localhost:3000`

## 📚 Funcionalidades Implementadas

### ✅ Autenticação
- Registro de usuários
- Login com JWT
- Proteção de rotas
- Token automático em requisições

### ✅ Calendário de Conteúdo
- Visualização mensal
- Criar/editar conteúdo
- Múltiplas plataformas (Instagram, Facebook, LinkedIn, etc.)
- Filtros por data
- Métricas de publicações

### ✅ Laboratório de Experimentação
- Criar hipóteses
- Definir métricas
- Acompanhar experimentos
- Dashboard de KPIs

### ✅ Design System
- 10+ componentes reutilizáveis
- Dark mode
- Totalmente tipado (TypeScript)
- Acessível

## 🔒 Segurança

- Senhas hasheadas com bcrypt (salt rounds: 10)
- Tokens JWT com expiração de 7 dias
- CORS configurado
- Validação de inputs
- Proteção contra SQL injection (Prisma)

## 📊 Banco de Dados

O projeto usa PostgreSQL via Supabase com as seguintes tabelas principais:

- `User` - Usuários
- `Hypothesis` - Hipóteses de growth
- `Experiment` - Experimentos
- `Content` - Conteúdo orgânico
- `SocialPlatform` - Plataformas sociais
- `PostPublication` - Agendamentos
- `Campaign` - Campanhas pagas

## 🎨 Design System

Componentes disponíveis em `frontend/src/components/ui/`:

- `Button` - Botões com variantes
- `Card` - Cards de conteúdo
- `Input` - Campos de texto
- `Select` - Dropdowns
- `Textarea` - Áreas de texto
- `Badge` - Indicadores de status
- `Alert` - Notificações
- `Modal` - Diálogos
- `Loading` - Spinners
- `Sidebar` - Navegação

## 🔮 Próximos Passos

- [ ] Implementar módulo de Tráfego Pago completo
- [ ] Dashboard de Analytics/Insights
- [ ] Upload de imagens para posts
- [ ] Integração com APIs de redes sociais
- [ ] Notificações em tempo real
- [ ] Testes automatizados
- [ ] Deploy em produção

## 📝 Licença

Projeto privado - Todos os direitos reservados.

## 👨‍💻 Desenvolvido por

Renan Teles - Growth Marketing Platform
