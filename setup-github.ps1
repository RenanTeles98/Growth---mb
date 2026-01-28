# Script de Setup do GitHub para GrowFy
# Execute este script APÓS instalar o Git

Write-Host "=== Setup do GitHub para GrowFy ===" -ForegroundColor Cyan
Write-Host ""

# 1. Configurar Git (substitua com seus dados)
Write-Host "1. Configurando Git..." -ForegroundColor Yellow
git config --global user.name "RenanTeles98"
git config --global user.email "seu-email@exemplo.com"  # SUBSTITUA COM SEU EMAIL

# 2. Inicializar repositório
Write-Host "2. Inicializando repositório Git..." -ForegroundColor Yellow
git init

# 3. Adicionar remote
Write-Host "3. Conectando ao GitHub..." -ForegroundColor Yellow
git remote add origin https://github.com/RenanTeles98/GrowFy.git

# 4. Criar branch main
Write-Host "4. Criando branch main..." -ForegroundColor Yellow
git branch -M main

# 5. Adicionar todos os arquivos
Write-Host "5. Adicionando arquivos..." -ForegroundColor Yellow
git add .

# 6. Fazer primeiro commit
Write-Host "6. Criando primeiro commit..." -ForegroundColor Yellow
git commit -m "feat: initial commit - GrowFy platform

- Backend: NestJS + Prisma + PostgreSQL (Supabase)
- Frontend: Next.js 14 + React + Tailwind CSS
- Features: Onboarding, Projects, Diagnosis, Experiments, Integrations
- Status: Development in progress"

# 7. Push para GitHub
Write-Host "7. Enviando para GitHub..." -ForegroundColor Yellow
Write-Host "   Você precisará fazer login com suas credenciais do GitHub" -ForegroundColor Cyan
git push -u origin main

Write-Host ""
Write-Host "=== Setup Concluído! ===" -ForegroundColor Green
Write-Host "Seu projeto está agora no GitHub: https://github.com/RenanTeles98/GrowFy" -ForegroundColor Green
