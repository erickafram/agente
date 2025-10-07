#!/bin/bash
# AgenteAI - Script de Instalação para Linux/macOS
# Execute com: chmod +x install.sh && ./install.sh

echo "🤖 Bem-vindo ao AgenteAI - Instalador Automático"
echo "================================================"
echo ""

# Detectar sistema operacional
OS="$(uname -s)"
case "${OS}" in
    Linux*)     MACHINE=Linux;;
    Darwin*)    MACHINE=Mac;;
    *)          MACHINE="UNKNOWN:${OS}"
esac

echo "💻 Sistema detectado: $MACHINE"
echo ""

# Verificar Node.js
echo "📦 Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "   ✅ Node.js encontrado: $NODE_VERSION"
else
    echo "   ❌ Node.js não encontrado!"
    
    if [ "$MACHINE" == "Mac" ]; then
        echo "   📥 Instalando via Homebrew..."
        brew install node
    elif [ "$MACHINE" == "Linux" ]; then
        echo "   📥 Instalando via apt..."
        curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
        sudo apt-get install -y nodejs
    fi
    
    echo "   ✅ Node.js instalado!"
fi

# Verificar Rust
echo ""
echo "🦀 Verificando Rust..."
if command -v rustc &> /dev/null; then
    RUST_VERSION=$(rustc --version)
    echo "   ✅ Rust encontrado: $RUST_VERSION"
else
    echo "   ❌ Rust não encontrado!"
    echo "   📥 Instalando Rust..."
    curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
    source "$HOME/.cargo/env"
    echo "   ✅ Rust instalado!"
fi

# Dependências específicas do Linux
if [ "$MACHINE" == "Linux" ]; then
    echo ""
    echo "📚 Verificando dependências do Tauri..."
    
    if command -v apt-get &> /dev/null; then
        echo "   📥 Instalando dependências via apt..."
        sudo apt-get update
        sudo apt-get install -y libwebkit2gtk-4.1-dev \
            build-essential curl wget file libssl-dev libgtk-3-dev \
            libayatana-appindicator3-dev librsvg2-dev
        echo "   ✅ Dependências instaladas!"
    fi
fi

# Instalar dependências do projeto
echo ""
echo "📚 Instalando dependências do projeto..."
npm install

if [ $? -eq 0 ]; then
    echo "   ✅ Dependências instaladas com sucesso!"
else
    echo "   ❌ Erro ao instalar dependências!"
    exit 1
fi

# Concluído
echo ""
echo "================================================"
echo "🎉 Instalação concluída com sucesso!"
echo ""
echo "📖 Próximos passos:"
echo "   1. Execute: npm run tauri:dev"
echo "   2. Configure sua API key nas configurações"
echo "   3. Comece a usar!"
echo ""
echo "📚 Documentação:"
echo "   - Guia Rápido: QUICKSTART.md"
echo "   - README: README.md"
echo "   - Desenvolvimento: DEVELOPMENT.md"
echo ""
echo "🚀 Boa sorte com seu AgenteAI!"


