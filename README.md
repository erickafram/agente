# 🤖 AgenteAI

**Assistente IA Discreto para Reuniões e Conversas**

Um sistema desktop moderno e transparente que permite obter respostas rápidas de IA durante reuniões, apresentações ou conversas. Inspirado no Pluely, com interface flutuante, transparente e atalhos de teclado globais.

## ✨ Funcionalidades

### 🎯 Core Features
- **Janela Flutuante Transparente** - Interface discreta que pode ser posicionada em qualquer lugar da tela
- **Atalhos de Teclado Globais** - Mostre/oculte o app rapidamente (padrão: `Ctrl+Shift+A`)
- **Integração com IA** - Suporte para OpenAI (GPT-4, GPT-3.5) e Anthropic Claude
- **Streaming de Respostas** - Veja as respostas sendo geradas em tempo real
- **Múltiplas Conversas** - Gerencie várias conversas simultaneamente

### 🎨 Interface
- **Arrastável** - Mova a janela para qualquer posição
- **Transparência Ajustável** - Configure a opacidade de 30% a 100%
- **UI Minimalista** - Design moderno com gradientes e animações suaves
- **Markdown & LaTeX** - Renderização completa de código, fórmulas matemáticas e tabelas
- **Syntax Highlighting** - Destaque de código com suporte a múltiplas linguagens

### ⚙️ Configurações
- **Múltiplos Providers** - OpenAI ou Anthropic
- **Modelos Customizáveis** - Escolha seu modelo preferido
- **System Prompts** - Personalize o comportamento da IA
- **Temperatura & Tokens** - Ajuste fino dos parâmetros de geração
- **Histórico Local** - Todas as conversas salvas localmente

## 🚀 Instalação

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [Rust](https://www.rust-lang.org/tools/install) (para compilar o Tauri)
- Windows, macOS ou Linux

### Passo a Passo

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd Agente
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute em modo de desenvolvimento**
```bash
npm run tauri:dev
```

4. **Compile para produção**
```bash
npm run tauri:build
```

Os instaladores estarão em `src-tauri/target/release/bundle/`

## 🔑 Configuração da API

1. Abra as **Configurações** clicando no ícone de engrenagem
2. Escolha seu **Provider** (OpenAI ou Anthropic)
3. Insira sua **API Key**:
   - OpenAI: https://platform.openai.com/api-keys
   - Anthropic: https://console.anthropic.com/
4. Configure o **Model** desejado:
   - OpenAI: `gpt-4o-mini`, `gpt-4o`, `gpt-3.5-turbo`
   - Anthropic: `claude-3-5-sonnet-20241022`, `claude-3-opus-20240229`
5. Ajuste **Temperature** (criatividade) e **Max Tokens** (tamanho da resposta)
6. Personalize o **System Prompt** para definir o comportamento da IA

## ⌨️ Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `Ctrl+Shift+A` (Windows/Linux)<br>`Cmd+Shift+A` (macOS) | Mostrar/Ocultar janela |
| `Enter` | Enviar mensagem |
| `Shift+Enter` | Nova linha no input |

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização moderna
- **Zustand** - Gerenciamento de estado
- **React Markdown** - Renderização de Markdown
- **KaTeX** - Renderização de LaTeX/matemática
- **Highlight.js** - Syntax highlighting

### Backend
- **Tauri 2.0** - Framework desktop (Rust)
- **SQLite** - Banco de dados local
- **Global Shortcuts** - Atalhos de teclado do sistema

### IA
- **OpenAI SDK** - Integração com GPT
- **Streaming** - Respostas em tempo real

## 📁 Estrutura do Projeto

```
Agente/
├── src/                      # Frontend React
│   ├── components/          # Componentes React
│   │   ├── ChatWindow.tsx   # Janela principal de chat
│   │   ├── MessageBubble.tsx # Mensagens
│   │   ├── Settings.tsx     # Configurações
│   │   └── TitleBar.tsx     # Barra de título
│   ├── services/            # Serviços
│   │   └── aiService.ts     # Integração com IA
│   ├── store/               # Estado global
│   │   └── useStore.ts      # Zustand store
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
├── src-tauri/               # Backend Tauri (Rust)
│   ├── src/
│   │   └── main.rs          # Aplicação Rust
│   ├── Cargo.toml           # Dependências Rust
│   └── tauri.conf.json      # Configuração Tauri
├── package.json             # Dependências Node
└── README.md                # Este arquivo
```

## 🎯 Casos de Uso

### 📊 Durante Reuniões
- Obtenha definições técnicas rapidamente
- Traduza termos em tempo real
- Gere resumos de pontos discutidos
- Encontre respostas para perguntas técnicas

### 🎤 Durante Apresentações
- Busque dados e estatísticas
- Esclareça conceitos complexos
- Obtenha exemplos práticos
- Suporte para perguntas da audiência

### 💼 No Dia a Dia
- Assistente pessoal sempre disponível
- Pesquisa rápida e discreta
- Apoio para escrita e comunicação
- Resolução de problemas técnicos

## 🔒 Privacidade & Segurança

- **Dados Locais**: Todas as conversas são armazenadas apenas no seu computador
- **Sem Telemetria**: Nenhum dado é enviado para terceiros (exceto a API de IA escolhida)
- **API Keys Seguras**: Suas chaves são armazenadas apenas localmente
- **Open Source**: Código aberto e auditável

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📝 Roadmap

- [ ] Integração com mais providers de IA (Google Gemini, Mistral)
- [ ] Reconhecimento de voz (Speech-to-Text)
- [ ] Síntese de voz (Text-to-Speech)
- [ ] Captura de áudio do sistema
- [ ] Templates de prompts pré-configurados
- [ ] Exportar conversas (PDF, Markdown)
- [ ] Temas customizáveis
- [ ] Suporte multi-idioma
- [ ] Plugins e extensões

## 📄 Licença

Este projeto é open source e está disponível sob a [MIT License](LICENSE).

## 🙏 Inspiração

Inspirado no [Pluely](https://github.com/pluely/pluely) - Um assistente IA invisível e poderoso.

---

**Desenvolvido com ❤️ usando Tauri + React + TypeScript**


