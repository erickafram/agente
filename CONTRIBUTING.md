# 🤝 Contribuindo para o AgenteAI

Obrigado por considerar contribuir para o AgenteAI! Este documento fornece diretrizes para contribuições.

## 📋 Índice

- [Código de Conduta](#código-de-conduta)
- [Como Posso Contribuir?](#como-posso-contribuir)
- [Processo de Desenvolvimento](#processo-de-desenvolvimento)
- [Diretrizes de Código](#diretrizes-de-código)
- [Commit Messages](#commit-messages)
- [Pull Requests](#pull-requests)

## 📜 Código de Conduta

### Nossa Promessa

Este projeto e todos os participantes estão comprometidos em tornar a participação uma experiência livre de assédio para todos, independentemente de idade, tamanho corporal, deficiência, etnia, identidade e expressão de gênero, nível de experiência, nacionalidade, aparência pessoal, raça, religião ou identidade e orientação sexual.

### Nossos Padrões

**Exemplos de comportamento que contribuem para criar um ambiente positivo incluem:**

- Usar linguagem acolhedora e inclusiva
- Respeitar pontos de vista e experiências diferentes
- Aceitar críticas construtivas graciosamente
- Focar no que é melhor para a comunidade
- Mostrar empatia com outros membros da comunidade

**Exemplos de comportamento inaceitável incluem:**

- Uso de linguagem ou imagens sexualizadas
- Trolling, comentários insultuosos/depreciativos e ataques pessoais ou políticos
- Assédio público ou privado
- Publicar informações privadas de outros sem permissão explícita
- Outras condutas que poderiam ser consideradas inadequadas em um ambiente profissional

## 🚀 Como Posso Contribuir?

### 🐛 Reportar Bugs

Antes de criar um bug report, verifique se o problema já não foi reportado. Se encontrar um issue similar, adicione um comentário ao invés de abrir um novo.

**Como reportar um bug:**

1. Use o template de issue do GitHub
2. Use um título claro e descritivo
3. Descreva os passos exatos para reproduzir o problema
4. Forneça exemplos específicos
5. Descreva o comportamento observado e o esperado
6. Inclua screenshots se possível
7. Especifique a versão do app e sistema operacional

**Exemplo de bug report:**

```markdown
**Descrição**
O app trava ao enviar mensagens longas com mais de 2000 caracteres.

**Passos para Reproduzir**
1. Abra o AgenteAI
2. Digite uma mensagem com mais de 2000 caracteres
3. Pressione Enter
4. O app congela

**Comportamento Esperado**
A mensagem deveria ser enviada normalmente ou mostrar erro de limite.

**Screenshots**
[anexar imagem]

**Ambiente**
- OS: Windows 11
- Versão: 0.1.0
- Provider: OpenAI
- Model: gpt-4o
```

### ✨ Sugerir Melhorias

**Como sugerir uma melhoria:**

1. Use o template de feature request
2. Explique por que essa melhoria seria útil
3. Forneça exemplos de uso
4. Se possível, sugira uma implementação

**Exemplo de feature request:**

```markdown
**Problema que Resolve**
Atualmente é difícil encontrar conversas antigas.

**Solução Proposta**
Adicionar uma barra de busca que permite procurar por texto nas conversas.

**Alternativas Consideradas**
- Tags para conversas
- Favoritos
- Filtros por data

**Contexto Adicional**
Isso seria especialmente útil para usuários com muitas conversas.
```

### 💻 Contribuir com Código

#### Setup do Ambiente

1. **Fork o repositório**
2. **Clone seu fork:**
   ```bash
   git clone https://github.com/seu-usuario/Agente.git
   cd Agente
   ```

3. **Instale dependências:**
   ```bash
   npm install
   ```

4. **Configure o ambiente:**
   - Copie `env.example.txt` para `.env`
   - Adicione suas API keys

5. **Execute em desenvolvimento:**
   ```bash
   npm run tauri:dev
   ```

#### Workflow de Desenvolvimento

1. **Crie uma branch para sua feature:**
   ```bash
   git checkout -b feature/minha-feature
   ```

2. **Faça suas alterações:**
   - Escreva código limpo e bem documentado
   - Siga as diretrizes de estilo
   - Adicione testes se aplicável

3. **Commit suas mudanças:**
   ```bash
   git add .
   git commit -m "feat: adiciona busca de conversas"
   ```

4. **Push para seu fork:**
   ```bash
   git push origin feature/minha-feature
   ```

5. **Abra um Pull Request**

## 📝 Diretrizes de Código

### TypeScript/React

```typescript
// ✅ BOM
interface UserMessage {
  id: string;
  content: string;
  timestamp: number;
}

const MessageComponent: React.FC<{ message: UserMessage }> = ({ message }) => {
  return <div>{message.content}</div>;
};

// ❌ RUIM
const msg = (m) => <div>{m.c}</div>;
```

### Rust

```rust
// ✅ BOM
#[tauri::command]
fn set_window_opacity(window: tauri::Window, opacity: f64) -> Result<(), String> {
    if opacity < 0.0 || opacity > 1.0 {
        return Err("Opacity must be between 0.0 and 1.0".to_string());
    }
    window.set_opacity(opacity).map_err(|e| e.to_string())
}

// ❌ RUIM
#[tauri::command]
fn swo(w: tauri::Window, o: f64) {
    w.set_opacity(o);
}
```

### Convenções Gerais

1. **Nomes Descritivos:**
   - Variáveis: `camelCase`
   - Constantes: `UPPER_SNAKE_CASE`
   - Componentes: `PascalCase`
   - Arquivos: `kebab-case.tsx`

2. **Comentários:**
   ```typescript
   // Explicar o "porquê", não o "o quê"
   // ✅ BOM: Validate opacity to prevent invisible window
   if (opacity < 0.3) return;

   // ❌ RUIM: Check if opacity is less than 0.3
   if (opacity < 0.3) return;
   ```

3. **Imports:**
   ```typescript
   // Organize imports: externos → internos → relativos
   import React from 'react';
   import { invoke } from '@tauri-apps/api/core';
   
   import { useStore } from '@/store';
   
   import { ChatWindow } from './ChatWindow';
   ```

4. **Props e Types:**
   ```typescript
   // Sempre defina tipos explícitos
   interface SettingsProps {
     onClose: () => void;
     initialValues?: SettingsData;
   }
   ```

## 📬 Commit Messages

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

### Formato

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Mudanças na documentação
- `style`: Formatação, ponto e vírgula, etc
- `refactor`: Refatoração de código
- `perf`: Melhorias de performance
- `test`: Adicionar testes
- `chore`: Tarefas de manutenção

### Exemplos

```bash
# Feature simples
git commit -m "feat: adiciona busca de conversas"

# Bug fix com escopo
git commit -m "fix(chat): corrige scroll automático"

# Breaking change
git commit -m "feat!: muda API de configuração

BREAKING CHANGE: Settings agora usa novo formato"

# Com body
git commit -m "refactor(db): otimiza queries do SQLite

- Adiciona índices em conversation_id
- Remove queries redundantes
- Melhora performance em 40%"
```

## 🔍 Pull Requests

### Checklist antes de abrir PR

- [ ] Código segue as diretrizes de estilo
- [ ] Comentários foram adicionados onde necessário
- [ ] Documentação foi atualizada
- [ ] Nenhum warning de linter
- [ ] Testes passam localmente
- [ ] Commit messages seguem convenção
- [ ] Branch está atualizada com main

### Template de PR

```markdown
## Descrição
Breve descrição das mudanças

## Tipo de Mudança
- [ ] Bug fix
- [ ] Nova feature
- [ ] Breaking change
- [ ] Documentação

## Como Testar
1. Execute `npm run tauri:dev`
2. Vá para Configurações
3. ...

## Screenshots (se aplicável)
[adicionar screenshots]

## Checklist
- [ ] Código testado localmente
- [ ] Documentação atualizada
- [ ] Sem warnings
- [ ] Commit messages válidos
```

### Processo de Review

1. **Automated Checks**: CI/CD roda testes e linting
2. **Code Review**: Mantenedor revisa o código
3. **Feedback**: Faça as mudanças solicitadas
4. **Aprovação**: PR é aprovado e merged
5. **Release**: Mudança incluída na próxima versão

## 🎨 Áreas para Contribuir

### 🟢 Iniciante

- Corrigir typos na documentação
- Melhorar mensagens de erro
- Adicionar traduções
- Atualizar dependências

### 🟡 Intermediário

- Implementar novas features simples
- Corrigir bugs conhecidos
- Melhorar UI/UX
- Adicionar testes

### 🔴 Avançado

- Implementar novos providers de IA
- Otimizações de performance
- Arquitetura e refatorações
- Segurança e validações

## 📚 Recursos

- [React Docs](https://react.dev/)
- [Tauri Docs](https://tauri.app/)
- [Rust Book](https://doc.rust-lang.org/book/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💬 Precisa de Ajuda?

- **Issues**: Para bugs e features
- **Discussions**: Para perguntas e ideias
- **Discord**: [Link do servidor] (se houver)

## 📄 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a MIT License.

---

**Obrigado por contribuir para o AgenteAI! 🚀**

