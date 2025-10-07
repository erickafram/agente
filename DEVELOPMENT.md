# 🔧 Guia de Desenvolvimento - AgenteAI

## Estrutura do Projeto

### Frontend (`/src`)
```
src/
├── components/          # Componentes React
│   ├── ChatWindow.tsx   # Janela principal com lista de mensagens
│   ├── MessageBubble.tsx # Componente individual de mensagem
│   ├── Settings.tsx     # Painel de configurações
│   └── TitleBar.tsx     # Barra de título customizada
├── hooks/               # React hooks customizados
│   └── useDatabase.ts   # Hook para integração com SQLite
├── services/            # Serviços e lógica de negócio
│   ├── aiService.ts     # Integração com APIs de IA
│   └── dbService.ts     # Operações de banco de dados
├── store/               # Gerenciamento de estado
│   └── useStore.ts      # Zustand store global
├── App.tsx              # Componente raiz
├── main.tsx             # Entry point React
└── index.css            # Estilos globais e Tailwind
```

### Backend (`/src-tauri`)
```
src-tauri/
├── src/
│   └── main.rs          # Aplicação Rust/Tauri
├── icons/               # Ícones do app
├── Cargo.toml           # Dependências Rust
└── tauri.conf.json      # Configuração do Tauri
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Apenas Vite (frontend)
npm run tauri:dev        # App completo com hot-reload

# Build
npm run build            # Build frontend
npm run tauri:build      # Build completo (executável)

# Preview
npm run preview          # Preview do build frontend
```

## Arquitetura

### Estado Global (Zustand)

O estado é gerenciado centralmente em `src/store/useStore.ts`:

```typescript
interface AppState {
  conversations: Conversation[]      // Todas as conversas
  currentConversationId: string      // Conversa ativa
  settings: Settings                 // Configurações do app
  isMinimized: boolean              // Estado da UI
  showSettings: boolean             // Painel de config
  
  // Actions
  addConversation()
  updateConversation()
  deleteConversation()
  addMessage()
  updateSettings()
}
```

### Fluxo de Dados

1. **Usuário digita mensagem** → ChatWindow.tsx
2. **Mensagem enviada para IA** → aiService.ts
3. **Resposta processada** → Streaming ou resposta completa
4. **Estado atualizado** → useStore.ts
5. **UI re-renderiza** → React updates
6. **Salvo no DB** → dbService.ts (background)

### Comunicação Tauri (Rust ↔ React)

**Commands (React → Rust):**
```typescript
// Frontend
await invoke('set_window_opacity', { opacity: 0.5 })

// Backend (Rust)
#[tauri::command]
fn set_window_opacity(window: tauri::Window, opacity: f64) {
  window.set_opacity(opacity).unwrap()
}
```

**Events (Rust → React):**
```typescript
// Escutar eventos
await listen('window-focused', (event) => {
  console.log('Window focused:', event)
})
```

## Adicionando Funcionalidades

### 1. Nova Feature de UI

**Exemplo: Adicionar botão de copiar mensagem**

1. Criar componente em `src/components/`:
```tsx
// src/components/CopyButton.tsx
export function CopyButton({ text }: { text: string }) {
  const copy = () => {
    navigator.clipboard.writeText(text)
  }
  
  return (
    <button onClick={copy}>
      <Copy className="w-4 h-4" />
    </button>
  )
}
```

2. Adicionar ao `MessageBubble.tsx`:
```tsx
import { CopyButton } from './CopyButton'

// No render:
<div className="message-actions">
  <CopyButton text={message.content} />
</div>
```

### 2. Novo Provider de IA

**Exemplo: Adicionar Google Gemini**

1. Instalar SDK:
```bash
npm install @google/generative-ai
```

2. Atualizar `aiService.ts`:
```typescript
import { GoogleGenerativeAI } from '@google/generative-ai'

export class AIService {
  private gemini: GoogleGenerativeAI | null = null
  
  constructor(apiKey: string, provider: string) {
    if (provider === 'gemini') {
      this.gemini = new GoogleGenerativeAI(apiKey)
    }
    // ... resto do código
  }
  
  async sendMessage(messages, options) {
    if (this.gemini) {
      const model = this.gemini.getGenerativeModel({ 
        model: "gemini-pro" 
      })
      const result = await model.generateContent(/* ... */)
      return result.response.text()
    }
    // ... outros providers
  }
}
```

3. Atualizar types em `useStore.ts`:
```typescript
apiProvider: 'openai' | 'anthropic' | 'gemini'
```

4. Atualizar UI em `Settings.tsx`:
```tsx
<option value="gemini">Google Gemini</option>
```

### 3. Novo Command do Tauri

**Exemplo: Adicionar captura de screenshot**

1. Adicionar no `main.rs`:
```rust
#[tauri::command]
async fn take_screenshot(window: tauri::Window) -> Result<String, String> {
    // Implementação de screenshot
    Ok("screenshot_path".to_string())
}
```

2. Registrar command:
```rust
.invoke_handler(tauri::generate_handler![
    set_window_opacity,
    toggle_always_on_top,
    take_screenshot  // novo
])
```

3. Usar no frontend:
```typescript
const path = await invoke<string>('take_screenshot')
```

### 4. Nova Tabela no Banco

**Exemplo: Adicionar favoritos**

1. Atualizar `dbService.ts`:
```typescript
export const initDatabase = async () => {
  // ... código existente
  
  await db.execute(`
    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY,
      message_id TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (message_id) REFERENCES messages (id)
    )
  `)
}

export const addFavorite = async (messageId: string) => {
  const db = await initDatabase()
  await db.execute(
    'INSERT INTO favorites (id, message_id, created_at) VALUES (?, ?, ?)',
    [nanoid(), messageId, Date.now()]
  )
}
```

2. Atualizar store:
```typescript
interface AppState {
  favorites: string[]  // IDs das mensagens favoritas
  addFavorite: (messageId: string) => void
}
```

## Debugging

### Frontend (React)

**Chrome DevTools:**
```bash
npm run tauri:dev
# Pressione F12 no app para abrir DevTools
```

**React DevTools:**
```bash
# Instale a extensão no Chrome/Edge
# DevTools aparecerão automaticamente
```

### Backend (Rust)

**Logs no Console:**
```rust
println!("Debug: {:?}", value);
```

**Rust Analyzer (VSCode):**
```json
// .vscode/settings.json
{
  "rust-analyzer.checkOnSave.command": "clippy"
}
```

## Testes

### Unit Tests (TypeScript)

```bash
npm install -D vitest @testing-library/react
```

```typescript
// src/services/aiService.test.ts
import { describe, it, expect } from 'vitest'
import { AIService } from './aiService'

describe('AIService', () => {
  it('should create instance', () => {
    const service = new AIService('test-key', 'openai')
    expect(service).toBeDefined()
  })
})
```

### Integration Tests (Rust)

```rust
// src-tauri/src/main.rs
#[cfg(test)]
mod tests {
    #[test]
    fn test_opacity() {
        assert!(0.5 >= 0.0 && 0.5 <= 1.0);
    }
}
```

## Performance

### Otimizações React

1. **Memoização:**
```tsx
import { memo, useMemo, useCallback } from 'react'

const MessageBubble = memo(({ message }) => {
  // Componente só re-renderiza se message mudar
})

const messages = useMemo(() => 
  conversations.find(c => c.id === id)?.messages || [],
  [conversations, id]
)

const handleSend = useCallback(() => {
  // Função estável entre renders
}, [dependencies])
```

2. **Code Splitting:**
```tsx
import { lazy, Suspense } from 'react'

const Settings = lazy(() => import('./Settings'))

function App() {
  return (
    <Suspense fallback={<Loading />}>
      {showSettings && <Settings />}
    </Suspense>
  )
}
```

### Otimizações Tauri

1. **Bundle Size:**
```toml
# Cargo.toml
[profile.release]
opt-level = "z"
lto = true
codegen-units = 1
```

2. **Treeshaking:**
```json
// tauri.conf.json
"bundle": {
  "active": true,
  "targets": "all",
  "windows": {
    "wix": {
      "language": "pt-BR"
    }
  }
}
```

## Publicação

### Build de Produção

```bash
npm run tauri:build
```

**Outputs:**
- Windows: `.msi` e `.exe` em `src-tauri/target/release/bundle/`
- macOS: `.dmg` e `.app`
- Linux: `.deb`, `.rpm`, `.AppImage`

### Code Signing

**Windows:**
```powershell
# Obter certificado
# Configurar em tauri.conf.json
"windows": {
  "certificateThumbprint": "YOUR_THUMBPRINT",
  "digestAlgorithm": "sha256"
}
```

**macOS:**
```bash
# Apple Developer account necessário
# Configurar em tauri.conf.json
"macOS": {
  "signingIdentity": "Developer ID Application: Your Name",
  "provisioningProfile": "path/to/profile"
}
```

## Contribuindo

### Workflow

1. **Fork** o repositório
2. **Clone** seu fork
3. **Branch** para feature: `git checkout -b feature/amazing`
4. **Commit**: `git commit -m 'Add amazing feature'`
5. **Push**: `git push origin feature/amazing`
6. **Pull Request** no GitHub

### Convenções

**Commits:**
```
feat: add voice recognition
fix: resolve memory leak in chat
docs: update README
style: format code
refactor: simplify aiService
test: add unit tests for store
chore: update dependencies
```

**Branches:**
- `main` - produção estável
- `develop` - desenvolvimento
- `feature/*` - novas features
- `fix/*` - bug fixes
- `docs/*` - documentação

## Recursos

- [Tauri Docs](https://tauri.app/)
- [React Docs](https://react.dev/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

**Happy Coding! 💻**


