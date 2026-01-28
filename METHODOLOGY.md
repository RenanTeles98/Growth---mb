# Metodologia Científica de Growth - Growfy

## 🔬 Fundamentos

O Growfy implementa uma metodologia científica rigorosa para garantir que todas as decisões de growth sejam baseadas em dados e evidências, não em opiniões ou achismos.

---

## 📐 O Método Científico Aplicado ao Growth

### 1. Observação (Diagnóstico)

**Princípio:** Identificar problemas através de dados, não intuição

**Como funciona:**
- Análise do funil AARRR
- Identificação de gargalos com métricas
- Comparação valor atual vs. meta
- Rastreabilidade: Cada diagnóstico é registrado

**Por que é importante:**
- Evita viés de confirmação
- Foca em problemas reais
- Cria baseline para medição

---

### 2. Hipótese (Hypothesis)

**Princípio:** Formular explicações testáveis

**Estrutura obrigatória:**
```
Se [AÇÃO PROPOSTA]
Então [RESULTADO ESPERADO]
Porque [SUPOSIÇÃO]
Medido por [MÉTRICA]
```

**Exemplo:**
```
Se otimizarmos as top 10 páginas para SEO
Então aumentaremos sessões orgânicas em 50%
Porque as páginas não estão ranqueando para palavras-chave alvo
Medido por Sessões Orgânicas (Google Analytics)
```

**Enforcement:**
- ✅ Hipótese DEVE estar ligada a diagnóstico
- ✅ Métrica primária DEVE ser definida
- ✅ Resultado esperado DEVE ser quantificável

---

### 3. Priorização (ICE Framework)

**Princípio:** Testar hipóteses com maior ROI primeiro

**Score ICE = (Impact + Confidence + Ease) / 3**

**Impact (1-10):** Quanto isso pode mover a métrica?
- 10: >50% de melhoria
- 7-9: 20-50% de melhoria
- 4-6: 10-20% de melhoria
- 1-3: <10% de melhoria

**Confidence (1-10):** Qual sua confiança que funcionará?
- 10: Evidência forte (dados, casos de sucesso)
- 7-9: Boa evidência (pesquisa, benchmarks)
- 4-6: Evidência moderada (hipótese razoável)
- 1-3: Evidência fraca (achismo)

**Ease (1-10):** Quão fácil é implementar?
- 10: <1 dia, sem dependências
- 7-9: 1-3 dias, poucas dependências
- 4-6: 1-2 semanas, algumas dependências
- 1-3: >2 semanas, muitas dependências

**Ordenação:**
1. Automática por ICE score
2. Manual (drag-and-drop) para ajustes estratégicos

---

### 4. Experimentação (A/B Testing)

**Princípio:** Testar com rigor estatístico

**Tipos de Teste:**

**A/B Test:**
- 1 controle + 1 variante
- Testa UMA variável
- Mais simples, mais rápido

**A/B/n Test:**
- 1 controle + N variantes
- Testa múltiplas versões da mesma variável
- Encontra melhor opção

**MVT (Multivariate Test):**
- Testa múltiplas variáveis simultaneamente
- Encontra melhor combinação
- Requer mais tráfego

**Critérios Mínimos:**
```
✅ Volume: ≥1000 impressões
✅ Duração: ≥7 dias
✅ Confiança: ≥95%
✅ Sazonalidade: Verificada
```

**Enforcement:**
- ✅ Experimento DEVE ter hipótese
- ✅ Critérios de conclusão DEVEM ser definidos
- ✅ Mínimo 2 variantes (controle + teste)

---

### 5. Análise Estatística

**Princípio:** Validar resultados com significância estatística

### Análise Frequentista (Z-test)

**Quando usar:** Testes A/B simples, decisões binárias

**Métricas:**
- **p-value:** Probabilidade de resultado ser acaso
  - <0.05 = Significativo (95% confiança)
  - <0.01 = Muito significativo (99% confiança)
- **Z-score:** Quantos desvios padrão da média
- **Confidence:** Nível de confiança (1 - p-value)

**Interpretação:**
```
p-value < 0.05 → Resultado significativo
p-value ≥ 0.05 → Resultado inconclusivo
```

### Análise Bayesiana

**Quando usar:** Decisões contínuas, múltiplas variantes

**Métricas:**
- **Probabilidade de Vencer:** Chance da variante ser melhor
  - >95% = Alta probabilidade
  - 80-95% = Boa probabilidade
  - <80% = Baixa probabilidade
- **Expected Loss:** Perda esperada se escolher errado
- **Recomendação:** SCALE, CONTINUE, STOP

**Vantagens:**
- Incorpora conhecimento prévio
- Permite decisões antes de 95% confiança
- Mais intuitivo para negócios

---

### 6. Controle de Viés

**Princípio:** Eliminar fontes de erro

**Vieses Detectados:**

**1. Viés de Volume:**
- Problema: Amostra muito pequena
- Detecção: <1000 impressões
- Solução: Aguardar mais dados

**2. Viés Temporal:**
- Problema: Teste muito curto
- Detecção: <7 dias
- Solução: Estender duração

**3. Viés de Sazonalidade:**
- Problema: Períodos atípicos (Black Friday, Natal)
- Detecção: Análise de calendário
- Solução: Ajustar período ou normalizar dados

**4. Viés de Seleção:**
- Problema: Amostra não representativa
- Detecção: Distribuição desigual
- Solução: Randomização adequada

**5. Viés de Confirmação:**
- Problema: Interpretar dados para confirmar crença
- Detecção: Análise cega (automated)
- Solução: Critérios pré-definidos

---

### 7. Aprendizado e Documentação

**Princípio:** Criar base de conhecimento cumulativa

**Campos Obrigatórios:**
```
✅ Resultado: VALIDATED | INVALIDATED | INCONCLUSIVE
✅ Aprendizado Principal: O que descobrimos (≥20 chars)
✅ O que Repetir: Boas práticas identificadas
✅ O que Evitar: Erros a não cometer
✅ Próximo Passo: Ação específica (≥15 chars)
```

**Por que é crítico:**
- Evita repetir erros
- Acelera aprendizado organizacional
- Cria playbooks de growth
- Permite análise de padrões

**Enforcement:**
- ✅ Learning DEVE ter todos campos preenchidos
- ✅ Próximo passo DEVE ser específico
- ✅ Qualidade mínima validada (comprimento)

---

### 8. Decisão Baseada em Dados

**Princípio:** Automatizar recomendações quando possível

**Lógica de Decisão:**

```
SE melhoria > 20% E confiança > 95%
  → SCALE (Escalar imediatamente)

SE melhoria > 10% E confiança > 90%
  → SCALE (Escalar com monitoramento)

SE melhoria > 0% E confiança > 80%
  → ITERATE (Iterar para aumentar impacto)

SE melhoria < 0%
  → DISCARD (Descartar e testar nova abordagem)

SENÃO
  → ITERATE (Resultado inconclusivo, ajustar)
```

**Rastreabilidade:**
- Cada decisão registrada
- Raciocínio documentado
- Histórico completo

---

## 🔒 Workflow Enforcement

**Princípio:** Impossibilitar atalhos que comprometem rigor

### Guards Implementados

**1. DiagnosisGuard:**
```
Hipótese → REQUER → Diagnóstico
```

**2. HypothesisGuard:**
```
Experimento → REQUER → Hipótese
```

**3. ObjectiveGuard:**
```
Ação → REQUER → North Star Metric definida
```

**4. CriteriaGuard:**
```
Conclusão → REQUER → Critérios mínimos atendidos
```

**5. LearningGuard:**
```
Aprendizado → REQUER → Todos campos + próximo passo
```

---

## 📊 Métricas de Sucesso

### Técnicas
- ✅ 100% hipóteses ligadas a diagnóstico
- ✅ 100% experimentos com learning
- ✅ 0% bypass de workflow
- ✅ >95% experimentos atingem significância

### Negócio
- ✅ Tempo médio diagnóstico → decisão <2 semanas
- ✅ >70% hipóteses validadas escaladas
- ✅ Base de conhecimento >50 learnings em 3 meses
- ✅ ROI positivo em 80% das ações

---

## 🎓 Referências

- **Lean Startup** - Eric Ries
- **Hacking Growth** - Sean Ellis
- **Trustworthy Online Controlled Experiments** - Kohavi et al.
- **Statistical Methods for A/B Testing** - Google
- **Bayesian Methods for Hackers** - Cameron Davidson-Pilon
