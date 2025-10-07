# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [0.1.0] - 2025-10-07

### 🎉 Lançamento Inicial

#### ✨ Adicionado
- **Interface Flutuante Transparente**
  - Janela customizável sem decorações
  - Transparência ajustável (30-100%)
  - Funcionalidade arrastar e soltar
  - Sempre no topo (configurável)
  - Suporte multi-monitor

- **Sistema de Chat Inteligente**
  - Integração com OpenAI (GPT-4, GPT-3.5)
  - Integração com Anthropic Claude
  - Streaming de respostas em tempo real
  - Múltiplas conversas simultâneas
  - Histórico persistente

- **Renderização Avançada**
  - Suporte completo a Markdown
  - Renderização de LaTeX/KaTeX para fórmulas matemáticas
  - Syntax highlighting para código
  - Suporte a tabelas, listas e blockquotes

- **Banco de Dados Local**
  - SQLite integrado para armazenamento
  - Salvamento automático de conversas
  - Persistência de configurações
  - Estrutura otimizada com índices

- **Atalhos de Teclado**
  - Atalho global customizável
  - Mostrar/ocultar app rapidamente
  - Envio de mensagens com Enter
  - Navegação por teclado

- **Configurações Completas**
  - Seleção de provider de IA (OpenAI/Anthropic)
  - Configuração de modelo
  - Ajuste de temperature e max tokens
  - System prompts customizáveis
  - Ajuste de opacidade da janela
  - Personalização de atalhos

- **UI/UX Moderna**
  - Design minimalista com Tailwind CSS
  - Gradientes e animações suaves
  - Scrollbar customizada
  - Indicadores de loading
  - Feedback visual em tempo real

#### 🛠️ Tecnologias
- **Frontend**: React 18 + TypeScript
- **Backend**: Tauri 2.0 (Rust)
- **Estado**: Zustand com persistência
- **Estilização**: Tailwind CSS
- **Banco de Dados**: SQLite
- **IA**: OpenAI SDK

#### 📚 Documentação
- README.md completo
- Guia de início rápido (QUICKSTART.md)
- Guia de desenvolvimento (DEVELOPMENT.md)
- Scripts de instalação (Windows/Linux/macOS)
- Licença MIT

#### 🎯 Casos de Uso
- Assistente durante reuniões
- Suporte em apresentações
- Ajuda em entrevistas
- Pesquisa rápida e discreta
- Tradução em tempo real
- Resolução de problemas técnicos

### 🔄 Roadmap

#### v0.2.0 (Próxima versão)
- [ ] Reconhecimento de voz (Speech-to-Text)
- [ ] Síntese de voz (Text-to-Speech)
- [ ] Captura de áudio do sistema
- [ ] Templates de system prompts
- [ ] Exportação de conversas (PDF/Markdown)

#### v0.3.0 (Futuro)
- [ ] Mais providers de IA (Google Gemini, Mistral)
- [ ] Temas customizáveis
- [ ] Suporte multi-idioma
- [ ] Plugins e extensões
- [ ] Sincronização na nuvem (opcional)

### 🐛 Problemas Conhecidos
- Ícones placeholder precisam ser substituídos por ícones reais
- SQLite persistence pode ter conflito com localStorage em alguns casos
- Windows: Janela pode não aparecer em todas as configurações multi-monitor

### 📝 Notas
Este é o lançamento inicial do AgenteAI, inspirado no [Pluely](https://github.com/pluely/pluely). 
O foco foi criar uma base sólida com as funcionalidades core para assistência em tempo real.

---

## [Unreleased]

### Em Desenvolvimento
- Melhorias na performance de streaming
- Otimizações de memória
- Testes automatizados

---

**Legenda:**
- ✨ Adicionado: Novas funcionalidades
- 🔧 Modificado: Mudanças em funcionalidades existentes
- 🐛 Corrigido: Correções de bugs
- ❌ Removido: Funcionalidades removidas
- 🔒 Segurança: Correções de segurança
- 📝 Documentação: Mudanças na documentação


