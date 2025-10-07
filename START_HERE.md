# 🚀 COMECE AQUI - AgenteAI

## ⚡ Início Rápido (3 minutos)

### Para Windows (PowerShell)

```powershell
# 1. Instale automaticamente
.\install.ps1

# 2. Execute o app
npm run tauri:dev

# 3. Configure sua API key
# Clique em ⚙️ no canto superior direito
```

### Para Linux/macOS (Terminal)

```bash
# 1. Instale automaticamente
chmod +x install.sh
./install.sh

# 2. Execute o app
npm run tauri:dev

# 3. Configure sua API key
# Clique em ⚙️ no canto superior direito
```

## 📖 O Que É o AgenteAI?

**AgenteAI** é um assistente de IA discreto e flutuante que você pode usar durante:

- 🎯 **Reuniões** - Obtenha respostas rápidas sem interromper
- 🎤 **Apresentações** - Busque dados e fatos instantaneamente  
- 💼 **Entrevistas** - Tenha suporte técnico em tempo real
- 📚 **Estudos** - Tire dúvidas rapidamente
- 💬 **Conversas** - Traduza e esclareça termos

## ✨ Principais Recursos

| Recurso | Descrição |
|---------|-----------|
| 🪟 **Flutuante** | Janela transparente que fica sobre outros apps |
| ⌨️ **Atalhos** | `Ctrl+Shift+A` para mostrar/ocultar |
| 🤖 **Multi-IA** | OpenAI (GPT) ou Anthropic (Claude) |
| 💬 **Streaming** | Veja respostas aparecendo em tempo real |
| 📊 **Markdown** | Suporte completo com código e LaTeX |
| 💾 **Histórico** | Todas conversas salvas localmente |
| 🎨 **Personalizável** | Ajuste opacidade, prompts, modelos |

## 🔑 Como Obter API Key

### OpenAI (Recomendado)

1. Acesse: https://platform.openai.com/api-keys
2. Crie uma conta (se necessário)
3. Clique em **"Create new secret key"**
4. Copie a chave (começa com `sk-...`)
5. **IMPORTANTE**: Adicione créditos em https://platform.openai.com/billing
   - Mínimo: $5 USD
   - Sugestão: $10-20 USD para uso moderado

### Anthropic Claude (Alternativa)

1. Acesse: https://console.anthropic.com/
2. Crie uma conta
3. Vá para **"API Keys"**
4. Clique em **"Create Key"**
5. Copie a chave
6. Adicione créditos conforme necessário

## 🎯 Primeiros Passos

### 1. Instale e Execute

```bash
# Opção A: Script automático
.\install.ps1  # Windows
./install.sh   # Linux/Mac

# Opção B: Manual
npm install
npm run tauri:dev
```

### 2. Configure

1. **Abra o app** (janela flutuante aparecerá)
2. Clique em **⚙️ Configurações**
3. Configure:
   ```
   Provider: OpenAI
   API Key: sk-sua-chave-aqui
   Model: gpt-4o-mini
   Temperature: 0.7
   ```
4. Clique em **💾 Salvar**

### 3. Use!

```
Você: Como funciona a fotossíntese?
AI: [Resposta detalhada...]

Você: Explique em 3 frases
AI: [Versão resumida...]
```

## 🎨 Personalize

### Transparência
- Vá em **Configurações → Interface → Opacity**
- Arraste o slider (30% a 100%)
- Ideal: 80-95% para reuniões

### Atalho Global
- Vá em **Configurações → Interface → Global Shortcut**
- Digite: `CommandOrControl+Shift+A` (padrão)
- Outros exemplos:
  - `Alt+Space`
  - `CommandOrControl+Q`
  - `Shift+Escape`

### System Prompt
Personalize o comportamento da IA:

**Para reuniões técnicas:**
```
Você é um assistente técnico. Seja preciso, conciso e use 
termos técnicos corretos. Respostas com no máximo 3 frases.
```

**Para tradução:**
```
Traduza automaticamente entre inglês e português. Seja natural 
e inclua o termo original entre parênteses quando relevante.
```

**Para apresentações:**
```
Forneça dados, estatísticas e fatos. Use analogias quando 
apropriado. Seja persuasivo mas preciso.
```

## 📚 Documentação Completa

| Arquivo | Conteúdo |
|---------|----------|
| [`README.md`](README.md) | Visão geral completa do projeto |
| [`QUICKSTART.md`](QUICKSTART.md) | Guia detalhado de início rápido |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | Guia para desenvolvedores |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Como contribuir |
| [`CHANGELOG.md`](CHANGELOG.md) | Histórico de versões |

## 🔧 Comandos Úteis

```bash
# Desenvolvimento (com hot-reload)
npm run tauri:dev

# Build para produção
npm run tauri:build

# Apenas frontend (Vite)
npm run dev

# Preview do build
npm run preview
```

## 🐛 Problemas Comuns

### "API key não configurada"
**Solução**: Adicione sua API key em Configurações

### "Failed to fetch" ou erro 401
**Solução**: API key inválida. Verifique e gere uma nova

### "Rate limit exceeded"
**Solução**: Aguarde alguns minutos ou aumente seu plano da API

### App não aparece
**Solução**: 
- Pressione `Ctrl+Shift+A`
- Ou verifique se não está em outra tela (multi-monitor)

### Muito lento
**Solução**: 
- Use modelo mais rápido: `gpt-4o-mini`
- Reduza `Max Tokens` para 1000

### Janela não transparente
**Solução**: Ajuste opacidade em Configurações → Interface

## 💡 Dicas Pro

### 🚀 Máxima Velocidade
```
Model: gpt-4o-mini
Temperature: 0.3
Max Tokens: 500
System Prompt: "Seja extremamente breve. Máximo 2 frases."
```

### 🎯 Máxima Qualidade
```
Model: gpt-4o ou claude-3-5-sonnet
Temperature: 0.7
Max Tokens: 3000
System Prompt: [personalizado para seu caso]
```

### 🥷 Discrição Total
1. Opacidade: 30-50%
2. Posição: Monitor secundário
3. Atalho rápido: `Alt+Space`
4. Minimize quando não usar

## 🎥 Casos de Uso

### Durante Reunião Técnica
```
Pergunta: "O que é arquitetura microserviços?"
Resposta: Breve explicação técnica
Uso: Responder perguntas sem pausar reunião
```

### Em Apresentação
```
Pergunta: "Estatísticas recentes sobre IA"
Resposta: Dados e fatos atualizados
Uso: Enriquecer apresentação com dados
```

### Em Entrevista
```
Pergunta: "Como explicar SOLID principles?"
Resposta: Explicação clara e exemplos
Uso: Preparação rápida para perguntas
```

### Para Tradução
```
System Prompt: "Traduza tudo automaticamente"
Input: "What is the deadline?"
Output: "Qual é o prazo? (deadline)"
```

## 🛣️ Próximos Passos

1. ✅ Instale e configure
2. ✅ Teste com perguntas simples
3. ✅ Ajuste configurações ao seu gosto
4. ✅ Experimente em uma reunião real
5. ✅ Personalize system prompts
6. ✅ Compartilhe feedback!

## 📞 Suporte

- 🐛 **Bugs**: Abra uma issue no GitHub
- 💡 **Ideias**: Use GitHub Discussions
- 📧 **Contato**: [seu-email]

## 🌟 Contribua

Adoramos contribuições! Veja [`CONTRIBUTING.md`](CONTRIBUTING.md)

## 📄 Licença

MIT License - Veja [`LICENSE`](LICENSE)

---

## 🎉 Pronto!

Você está pronto para usar o AgenteAI!

```bash
# Execute agora:
npm run tauri:dev
```

**Pressione `Ctrl+Shift+A` para mostrar/ocultar o app a qualquer momento!**

---

**Desenvolvido com ❤️ inspirado no [Pluely](https://github.com/pluely/pluely)**

