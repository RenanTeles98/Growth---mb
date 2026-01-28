# Growth OS - Arquitetura do Sistema

Documentação técnica da arquitetura da plataforma Growth OS.

## 📐 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                     FRONTEND (Next.js)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │   Lab    │  │ Organic  │             │
│  │  Pages   │  │  Pages   │  │  Pages   │             │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘             │
│       │             │              │                    │
│       └─────────────┴──────────────┘                    │
│                     │                                    │
│              ┌──────▼──────┐                            │
│              │  API Client │                            │
│              │  (lib/api)  │                            │
│              └──────┬──────┘                            │
└─────────────────────┼──────────────────────────────────┘
                      │ HTTP/JSON + JWT
                      │
┌─────────────────────▼──────────────────────────────────┐
│                  BACKEND (NestJS)                       │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Controllers Layer                    │  │
│  │  ┌────────┐ ┌────────┐ ┌─────────┐ ┌─────────┐  │  │
│  │  │  Auth  │ │  Lab   │ │ Organic │ │  Paid   │  │  │
│  │  └───┬────┘ └───┬────┘ └────┬────┘ └────┬────┘  │  │
│  └──────┼──────────┼───────────┼──────────┼────────┘  │
│         │          │           │          │            │
│  ┌──────▼──────────▼───────────▼──────────▼────────┐  │
│  │              Services Layer                      │  │
│  │  (Business Logic & Data Access)                  │  │
│  └──────────────────┬───────────────────────────────┘  │
│                     │                                   │
│              ┌──────▼──────┐                            │
│              │   Prisma    │                            │
│              │   Client    │                            │
│              └──────┬──────┘                            │
└─────────────────────┼──────────────────────────────────┘
                      │ SQL
                      │
┌─────────────────────▼──────────────────────────────────┐
│              DATABASE (PostgreSQL/Supabase)             │
│  ┌────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐    │
│  │  User  │ │Hypothesis│ │ Content │ │ Campaign │    │
│  └────────┘ └──────────┘ └─────────┘ └──────────┘    │
└─────────────────────────────────────────────────────────┘
```

## 🏗️ Padrões Arquiteturais

### Backend (NestJS)

**Padrão: Modular + Layered Architecture**

1. **Controllers** - Recebem requisições HTTP
2. **Services** - Lógica de negócio
3. **Prisma** - Acesso a dados (ORM)
4. **Guards** - Autenticação/Autorização

**Exemplo de fluxo:**
```
Request → Controller → Guard → Service → Prisma → Database
                                  ↓
Response ← Controller ← Service ← Prisma ← Database
```

### Frontend (Next.js)

**Padrão: Component-Based + Atomic Design**

1. **Pages** (`app/`) - Rotas da aplicação
2. **Components** (`components/ui/`) - Componentes reutilizáveis
3. **Lib** (`lib/`) - Utilitários e helpers
4. **Hooks** - Lógica compartilhada (React Hooks)

## 🔐 Fluxo de Autenticação

```
1. User → POST /auth/login { email, password }
2. Backend → Valida credenciais (bcrypt)
3. Backend → Gera JWT token
4. Backend → Response { access_token, user }
5. Frontend → Salva token no localStorage
6. Frontend → Todas requisições incluem: 
              Authorization: Bearer {token}
7. Backend → JwtStrategy valida token
8. Backend → Retorna dados do usuário
```

## 📊 Modelo de Dados

### Entidades Principais

**User**
- id (UUID)
- email (unique)
- password (hashed)
- name
- role

**Hypothesis**
- id (UUID)
- problem
- assumption
- primaryMetric
- status
- userId (FK → User)

**Content**
- id (UUID)
- title
- description
- status
- userId (FK → User)

**Campaign**
- id (UUID)
- name
- budget
- startDate
- endDate

## 🔄 Fluxo de Dados (Exemplo: Criar Hipótese)

```
1. User preenche formulário em /lab/new
2. Frontend → POST /lab/hypotheses
   Body: { userId, problem, assumption, primaryMetric }
3. Backend → LabController.createHypothesis()
4. Backend → LabService.createHypothesis()
5. Backend → Prisma.hypothesis.create()
6. Database → INSERT INTO hypothesis
7. Database → Retorna registro criado
8. Backend → Response 201 Created
9. Frontend → Redireciona para /lab
10. Frontend → GET /lab/hypotheses
11. Frontend → Renderiza lista atualizada
```

## 🛡️ Segurança

### Implementações

1. **Autenticação**
   - JWT com expiração (7 dias)
   - Senhas hasheadas (bcrypt, 10 rounds)
   - Token em header Authorization

2. **Autorização**
   - Guards do NestJS
   - Validação de propriedade (userId)

3. **Proteção de Dados**
   - SQL Injection → Prisma (prepared statements)
   - XSS → React (escape automático)
   - CORS configurado

### Melhorias Futuras

- [ ] Rate limiting
- [ ] Refresh tokens
- [ ] 2FA (Two-Factor Authentication)
- [ ] Logs de auditoria
- [ ] Criptografia de dados sensíveis

## 📈 Escalabilidade

### Atual
- Monolito (Backend único)
- Database único (Supabase)
- Frontend estático

### Futuro
- Microserviços (separar módulos)
- Cache (Redis)
- CDN para assets
- Load balancer
- Database replication

## 🧪 Qualidade de Código

### Boas Práticas Implementadas

✅ TypeScript em 100% do código
✅ Componentes reutilizáveis
✅ Separação de responsabilidades
✅ Nomenclatura consistente
✅ Estrutura modular

### A Implementar

- [ ] Testes unitários
- [ ] Testes E2E
- [ ] ESLint rules customizadas
- [ ] Husky (pre-commit hooks)
- [ ] CI/CD pipeline

## 📦 Deploy

### Recomendações

**Frontend:**
- Vercel (recomendado para Next.js)
- Netlify
- AWS Amplify

**Backend:**
- Railway
- Render
- AWS EC2/ECS
- DigitalOcean

**Database:**
- Supabase (atual)
- AWS RDS
- PlanetScale

## 🔧 Manutenção

### Atualizações Regulares

1. Dependências (npm update)
2. Prisma schema (migrations)
3. Backup do banco de dados
4. Monitoramento de erros
5. Performance monitoring

### Logs Importantes

- Erros de autenticação
- Falhas de API
- Queries lentas
- Uso de memória
