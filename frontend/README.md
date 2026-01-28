# Growth OS - Frontend

Interface web construída com Next.js 14, TypeScript e Tailwind CSS.

## 🚀 Tecnologias

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React 18

## 📁 Estrutura

```
src/
├── app/                    # Pages (App Router)
│   ├── auth/              # Autenticação
│   │   ├── login/
│   │   └── register/
│   ├── lab/               # Laboratório
│   │   ├── new/
│   │   └── page.tsx
│   ├── organic/           # Calendário
│   │   ├── new/
│   │   └── page.tsx
│   ├── paid/              # Tráfego pago
│   ├── insights/          # Analytics
│   ├── layout.tsx         # Layout global
│   ├── page.tsx           # Dashboard
│   └── globals.css        # Estilos globais
│
├── components/
│   ├── ui/                # Design System
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Textarea.tsx
│   │   ├── Badge.tsx
│   │   ├── Alert.tsx
│   │   ├── Modal.tsx
│   │   ├── Loading.tsx
│   │   └── Sidebar.tsx
│   └── Calendar.tsx       # Calendário customizado
│
└── lib/
    ├── api.ts             # Cliente HTTP
    └── auth.ts            # Gerenciamento de token
```

## 🎨 Design System

### Componentes Disponíveis

#### Button
```tsx
import { Button } from "@/components/ui/Button";

<Button variant="primary" size="lg">Clique aqui</Button>
<Button variant="ghost">Cancelar</Button>
```

Variantes: `primary`, `secondary`, `ghost`, `danger`
Tamanhos: `sm`, `md`, `lg`

#### Input
```tsx
import { Input } from "@/components/ui/Input";

<Input 
  label="Email" 
  type="email"
  error="Email inválido"
  helperText="Digite seu email"
/>
```

#### Select
```tsx
import { Select } from "@/components/ui/Select";

<Select 
  label="Plataforma"
  options={[
    { value: "instagram", label: "Instagram" },
    { value: "facebook", label: "Facebook" }
  ]}
/>
```

#### Badge
```tsx
import { Badge } from "@/components/ui/Badge";

<Badge variant="success">Ativo</Badge>
<Badge variant="error">Erro</Badge>
```

Variantes: `default`, `success`, `warning`, `error`, `info`

#### Alert
```tsx
import { Alert } from "@/components/ui/Alert";

<Alert variant="info" title="Informação">
  Sua mensagem aqui
</Alert>
```

#### Modal
```tsx
import { Modal } from "@/components/ui/Modal";

<Modal 
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Título"
  size="md"
>
  Conteúdo do modal
</Modal>
```

#### Loading
```tsx
import { Loading } from "@/components/ui/Loading";

<Loading size="lg" />
```

## 🔧 Configuração

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:3000`

### Build

```bash
npm run build
npm start
```

## 🌐 Rotas

- `/` - Dashboard principal
- `/auth/login` - Login
- `/auth/register` - Registro
- `/lab` - Laboratório de experimentação
- `/lab/new` - Nova hipótese
- `/organic` - Calendário de conteúdo
- `/organic/new` - Novo conteúdo
- `/paid` - Tráfego pago (placeholder)
- `/insights` - Analytics (placeholder)

## 🔐 Autenticação

O sistema usa JWT armazenado no `localStorage`:

```typescript
import { setToken, getToken, logout, isAuthenticated } from "@/lib/auth";

// Após login
setToken(response.access_token);

// Verificar se está autenticado
if (isAuthenticated()) {
  // Usuário logado
}

// Logout
logout(); // Remove token e redireciona
```

## 📡 API Client

```typescript
import { fetchAPI } from "@/lib/api";

// GET
const data = await fetchAPI("/lab/hypotheses");

// POST
const result = await fetchAPI("/lab/hypotheses", {
  method: "POST",
  body: JSON.stringify({ problem, assumption })
});
```

O token JWT é enviado automaticamente em todas as requisições.

## 🎨 Tailwind CSS

Configuração customizada em `tailwind.config.ts`:

- Dark mode suportado
- Cores personalizadas
- Componentes otimizados

## 📱 Responsividade

Todos os componentes são responsivos e funcionam em:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)
