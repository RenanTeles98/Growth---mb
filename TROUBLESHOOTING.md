# Troubleshooting Guide - Growfy

## 🔧 Problemas Comuns e Soluções

### Autenticação

#### ❌ "Invalid credentials"
**Causa:** Email ou senha incorretos

**Solução:**
1. Verifique se o email está correto
2. Use "Esqueci minha senha" se necessário
3. Certifique-se de não ter espaços extras

#### ❌ "Token expired"
**Causa:** Sessão expirou

**Solução:**
1. Faça login novamente
2. Token JWT expira após 24h

---

### Workflow

#### ❌ "Você precisa criar um diagnóstico primeiro"
**Causa:** Tentando criar hipótese sem diagnóstico

**Solução:**
1. Acesse **Diagnóstico**
2. Crie um diagnóstico
3. Depois crie a hipótese vinculada

#### ❌ "Experimento precisa estar vinculado a uma hipótese"
**Causa:** Tentando criar experimento sem hipótese

**Solução:**
1. Acesse **Laboratório**
2. Crie uma hipótese primeiro
3. Depois crie o experimento

#### ❌ "Campo obrigatório: Próximo passo"
**Causa:** Tentando criar learning sem definir próximo passo

**Solução:**
1. Preencha o campo "Próximo Passo"
2. Seja específico (mínimo 15 caracteres)
3. Exemplo: "Escalar para todas as 50 landing pages"

---

### Experimentos

#### ❌ "Volume insuficiente"
**Causa:** Menos de 1000 impressões

**Solução:**
1. Aguarde mais tráfego
2. Aumente budget se for tráfego pago
3. Estenda duração do teste

#### ❌ "Tempo insuficiente"
**Causa:** Teste rodando há menos de 7 dias

**Solução:**
1. Aguarde completar 7 dias
2. Evita viés de dia da semana
3. Captura padrões semanais

#### ❌ "Baixa confiança estatística"
**Causa:** Confiança <95%

**Solução:**
1. Aguarde mais dados
2. Aumente tamanho da amostra
3. Se diferença é muito pequena, pode ser inconclusivo

#### ❌ "Não consigo ver análise estatística"
**Causa:** Menos de 2 variantes ou sem dados

**Solução:**
1. Adicione pelo menos 2 variantes (controle + teste)
2. Certifique-se que há impressões/conversões
3. Aguarde dados serem coletados

---

### Integrações

#### ❌ "Erro ao conectar Instagram"
**Causa:** Permissões insuficientes ou token inválido

**Solução:**
1. Reconecte a conta
2. Aceite TODAS as permissões solicitadas
3. Verifique se é conta Business/Creator

#### ❌ "Dados não sincronizando"
**Causa:** Sync job falhou ou não rodou

**Solução:**
1. Verifique status em **Integrações**
2. Clique em "Sincronizar Agora"
3. Verifique logs de erro
4. Reconecte se necessário

#### ❌ "Access token expired"
**Causa:** Token do Instagram/Meta expirou

**Solução:**
1. Acesse **Integrações**
2. Clique em "Reconectar"
3. Autorize novamente

---

### Ferramentas

#### ❌ "Link rastreável não funciona"
**Causa:** Link não foi criado corretamente

**Solução:**
1. Verifique se shortCode está correto
2. URL deve ser: `seusite.com/l/shortCode`
3. Certifique-se que link foi salvo

#### ❌ "QR Code não lê"
**Causa:** QR Code muito pequeno ou baixa qualidade

**Solução:**
1. Baixe em alta resolução (400x400px)
2. Imprima em tamanho mínimo 2x2cm
3. Use fundo claro e QR escuro
4. Teste antes de imprimir em massa

#### ❌ "Landing page não carrega"
**Causa:** Página não publicada ou slug incorreto

**Solução:**
1. Verifique se página está **Publicada**
2. URL deve ser: `seusite.com/p/slug`
3. Slug deve ser único

---

### Performance

#### ❌ "Plataforma lenta"
**Causa:** Muitos dados ou conexão lenta

**Solução:**
1. Use filtros para reduzir dados exibidos
2. Limpe cache do navegador
3. Verifique sua conexão de internet

#### ❌ "Timeout ao carregar experimentos"
**Causa:** Muitos experimentos ou variantes

**Solução:**
1. Use paginação
2. Filtre por status (RUNNING, COMPLETED)
3. Archive experimentos antigos

---

### Dados

#### ❌ "Métricas não batem com Google Analytics"
**Causa:** Diferença de atribuição ou timezone

**Solução:**
1. Verifique timezone configurado
2. Compare mesmo período
3. Entenda modelo de atribuição
4. Pequenas diferenças (<5%) são normais

#### ❌ "Conversões não sendo rastreadas"
**Causa:** Pixel não instalado ou evento não configurado

**Solução:**
1. Verifique instalação do pixel
2. Teste evento de conversão
3. Veja console do navegador para erros
4. Confirme que evento está sendo disparado

---

### Drag-and-Drop

#### ❌ "Não consigo arrastar hipóteses"
**Causa:** JavaScript desabilitado ou erro de carregamento

**Solução:**
1. Recarregue a página
2. Verifique se JavaScript está habilitado
3. Tente outro navegador
4. Limpe cache

#### ❌ "Ordem não salva"
**Causa:** Não clicou em "Salvar Ordem"

**Solução:**
1. Após arrastar, clique em **💾 Salvar Ordem**
2. Aguarde confirmação
3. Recarregue para verificar

---

## 🆘 Ainda com Problemas?

### Logs de Erro

**Backend:**
```bash
cd backend
npm run start:dev
# Veja logs no console
```

**Frontend:**
```bash
cd frontend
npm run dev
# Abra DevTools (F12) → Console
```

### Reportar Bug

Envie para `support@growfy.com` com:
1. **Descrição:** O que aconteceu
2. **Passos:** Como reproduzir
3. **Esperado:** O que deveria acontecer
4. **Screenshots:** Se possível
5. **Navegador:** Chrome, Firefox, etc.
6. **Logs:** Console errors (F12)

### Suporte Técnico

- **Email:** support@growfy.com
- **Resposta:** Até 24h úteis
- **Urgente:** Marque como [URGENTE] no assunto

---

## 📚 Recursos Adicionais

- [Guia do Usuário](./USER_GUIDE.md)
- [Documentação API](./API_DOCUMENTATION.md)
- [Metodologia](./METHODOLOGY.md)
- [Vídeos Tutoriais](https://youtube.com/growfy)
