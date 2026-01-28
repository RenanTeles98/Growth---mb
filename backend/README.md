# Growth OS - Backend API

API REST construída com NestJS, Prisma e PostgreSQL.

## 🚀 Tecnologias

- NestJS 10
- Prisma ORM
- PostgreSQL (Supabase)
- JWT Authentication
- bcrypt
- TypeScript

## 📡 Endpoints

### Autenticação (`/auth`)

```
POST /auth/register
Body: { email, password, name? }
Response: { id, email, name }

POST /auth/login
Body: { email, password }
Response: { access_token, user: { id, email, name } }

GET /auth/me (protegido)
Headers: Authorization: Bearer {token}
Response: { id, email, name }
```

### Laboratório (`/lab`)

```
GET /lab/hypotheses
Response: Hypothesis[]

POST /lab/hypotheses
Body: { userId, problem, assumption, primaryMetric }
Response: Hypothesis

GET /lab/experiments
Response: Experiment[]
```

### Conteúdo Orgânico (`/organic`)

```
GET /organic/content
Query: ?start=YYYY-MM-DD&end=YYYY-MM-DD
Response: Content[]

POST /organic/content
Body: { title, description, status, scheduledDate? }
Response: Content

GET /organic/platforms
Response: SocialPlatform[]

POST /organic/schedule
Body: { contentId, socialAccountId, scheduledFor }
Response: PostPublication
```

### Tráfego Pago (`/paid`)

```
GET /paid/campaigns
Response: Campaign[]

POST /paid/campaigns
Body: { name, budget, startDate?, endDate? }
Response: Campaign
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env`:

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="sua-chave-secreta-aqui"
PORT=3001
```

### Instalação

```bash
npm install
```

### Migrações

```bash
# Aplicar schema ao banco
npx prisma db push

# Gerar Prisma Client
npx prisma generate

# Abrir Prisma Studio (GUI)
npx prisma studio
```

### Desenvolvimento

```bash
npm run start:dev
```

### Produção

```bash
npm run build
npm run start:prod
```

## 📁 Estrutura

```
src/
├── auth/               # Autenticação JWT
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── auth.controller.ts
│   ├── jwt.strategy.ts
│   └── jwt-auth.guard.ts
├── lab/                # Experimentação
├── organic/            # Conteúdo orgânico
├── paid/               # Tráfego pago
├── prisma/             # Prisma service
└── main.ts             # Entry point
```

## 🔒 Segurança

- Senhas hasheadas com bcrypt
- JWT com expiração configurável
- Guards para proteção de rotas
- CORS habilitado
- Validação de dados com class-validator

## 🧪 Testes

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```
