# 🚀 Guia de Início Rápido - AgenteAI

## Instalação Rápida (5 minutos)

### 1. Pré-requisitos

**Windows:**
```powershell
# Instale Node.js (se ainda não tiver)
winget install OpenJS.NodeJS

# Instale Rust
winget install Rustlang.Rust.MSVC
```

**macOS:**
```bash
# Instale Homebrew (se ainda não tiver)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instale Node.js e Rust
brew install node
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

**Linux (Ubuntu/Debian):**
```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Dependências do Tauri
sudo apt-get install -y libwebkit2gtk-4.1-dev \
  build-essential curl wget file libssl-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev
```

### 2. Clone e Configure

```bash
cd C:\wamp64\www\Agente  # Você já está aqui!

# Instale dependências
npm install
```

### 3. Execute!

```bash
# Modo desenvolvimento (com hot-reload)
npm run tauri:dev
```

O aplicativo abrirá automaticamente! 🎉

## ⚙️ Configuração Inicial

### Passo 1: Obtenha uma API Key

**OpenAI (Recomendado para começar):**
1. Acesse: https://platform.openai.com/api-keys
2. Faça login ou crie uma conta
3. Clique em "Create new secret key"
4. Copie a chave (começa com `sk-...`)
5. **Importante**: Você precisa adicionar créditos em https://platform.openai.com/billing

**Anthropic Claude (Alternativa):**
1. Acesse: https://console.anthropic.com/
2. Crie uma conta
3. Vá para "API Keys"
4. Gere uma nova chave

### Passo 2: Configure o App

1. **Abra o AgenteAI**
2. Clique no ícone de **⚙️ Configurações** (canto superior direito)
3. Em "API Configuration":
   - **Provider**: Escolha "OpenAI" ou "Anthropic"
   - **API Key**: Cole sua chave aqui
   - **Model**: 
     - Para OpenAI: `gpt-4o-mini` (mais barato) ou `gpt-4o` (mais poderoso)
     - Para Anthropic: `claude-3-5-sonnet-20241022`
4. Ajuste **Temperature** (0.7 é bom para começar)
5. Clique em **💾 Salvar Configurações**

### Passo 3: Comece a Usar!

1. Clique em **➕** para criar uma nova conversa
2. Digite sua pergunta na caixa de texto
3. Pressione **Enter** ou clique em **📤 Enviar**
4. Veja a resposta aparecer em tempo real!

## 🎯 Primeiros Passos

### Teste Básico
```
Você: Olá! Como funciona a fotossíntese?
AI: [Resposta detalhada sobre fotossíntese]
```

### Durante uma Reunião
1. Use `Ctrl+Shift+A` para mostrar/ocultar o app rapidamente
2. Digite sua pergunta
3. Leia a resposta discretamente
4. Esconda o app com `Ctrl+Shift+A` novamente

### Ajuste a Interface
- **Transparência**: Vá em Configurações → Interface → Opacity
- **Posição**: Arraste a janela pela barra superior
- **Atalho**: Mude em Configurações → Interface → Global Shortcut

## 📝 Exemplos de Prompts

### Para Reuniões Técnicas
```
"Explique o padrão Observer em menos de 50 palavras"
"Qual a diferença entre TCP e UDP? Seja breve"
"Como funciona o algoritmo de Dijkstra?"
```

### Para Apresentações
```
"Me dê 3 estatísticas recentes sobre IA"
"Explique machine learning para iniciantes"
"Quais são os benefícios da computação em nuvem?"
```

### Para Entrevistas
```
"Como responder 'qual seu maior defeito'?"
"Dicas para negociar salário"
"O que são SOLID principles?"
```

## 🛠️ Personalização Avançada

### System Prompts Úteis

**Assistente Conciso:**
```
Seja extremamente breve e direto. Máximo 2 frases por resposta.
Use linguagem simples e clara. Evite jargões quando possível.
```

**Tradutor em Tempo Real:**
```
Você é um tradutor. Traduza tudo do inglês para português e 
vice-versa. Seja preciso e natural. Inclua o termo original entre parênteses.
```

**Coach de Apresentação:**
```
Ajude-me durante apresentações. Forneça fatos, dados e explicações 
claras. Seja persuasivo e use analogias quando apropriado.
```

### Modelos Recomendados

| Modelo | Velocidade | Custo | Qualidade | Uso |
|--------|-----------|-------|-----------|-----|
| `gpt-4o-mini` | ⚡⚡⚡ | 💰 | ⭐⭐⭐ | Dia a dia |
| `gpt-4o` | ⚡⚡ | 💰💰💰 | ⭐⭐⭐⭐⭐ | Tarefas complexas |
| `claude-3-5-sonnet` | ⚡⚡ | 💰💰 | ⭐⭐⭐⭐⭐ | Análises profundas |

## 🐛 Resolução de Problemas

### "API key não configurada"
→ Vá em Configurações e adicione sua API key

### "Failed to fetch" ou erro 401
→ Sua API key está incorreta ou expirada. Gere uma nova.

### "Rate limit exceeded"
→ Você excedeu o limite da API. Aguarde alguns minutos ou aumente seu plano.

### Janela não aparece
→ Pressione `Ctrl+Shift+A` para mostrar/ocultar

### App muito lento
→ Use um modelo mais rápido como `gpt-4o-mini`

### Não está transparente
→ Ajuste a opacidade em Configurações → Interface

## 🎓 Próximos Passos

1. **Customize seu System Prompt** para seu caso de uso específico
2. **Experimente diferentes modelos** para ver qual funciona melhor
3. **Ajuste a interface** (transparência, posição) para sua preferência
4. **Crie atalhos personalizados** para acesso ultra-rápido
5. **Explore múltiplas conversas** para organizar tópicos diferentes

## 💡 Dicas Pro

### Velocidade Máxima
- Use `gpt-4o-mini` ou `gpt-3.5-turbo`
- Reduza `Max Tokens` para 500-1000
- Aumente `Temperature` para 0.3 (mais focado)

### Máxima Qualidade
- Use `gpt-4o` ou `claude-3-5-sonnet`
- Aumente `Max Tokens` para 3000-4000
- Use System Prompts bem detalhados

### Discrição Total
- Ajuste opacidade para 30-50%
- Posicione em uma tela secundária
- Use atalho global para mostrar/ocultar
- Minimize quando não estiver usando

## 📞 Precisa de Ajuda?

- **Issues**: [GitHub Issues](link-do-projeto)
- **Discussões**: [GitHub Discussions](link-do-projeto)
- **Email**: seu-email@exemplo.com

---

**Pronto para ser mais produtivo! 🚀**


