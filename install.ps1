# AgenteAI - Script de Instalação para Windows
# Execute com: .\install.ps1

Write-Host "🤖 Bem-vindo ao AgenteAI - Instalador Automático" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Verificar Node.js
Write-Host "📦 Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "   ✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Node.js não encontrado!" -ForegroundColor Red
    Write-Host "   📥 Instalando Node.js..." -ForegroundColor Yellow
    winget install OpenJS.NodeJS
    Write-Host "   ✅ Node.js instalado!" -ForegroundColor Green
}

# Verificar Rust
Write-Host ""
Write-Host "🦀 Verificando Rust..." -ForegroundColor Yellow
try {
    $rustVersion = rustc --version
    Write-Host "   ✅ Rust encontrado: $rustVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Rust não encontrado!" -ForegroundColor Red
    Write-Host "   📥 Por favor, instale Rust manualmente:" -ForegroundColor Yellow
    Write-Host "   https://www.rust-lang.org/tools/install" -ForegroundColor Cyan
    Write-Host "   Ou execute: winget install Rustlang.Rust.MSVC" -ForegroundColor Cyan
    exit 1
}

# Instalar dependências
Write-Host ""
Write-Host "📚 Instalando dependências do projeto..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Dependências instaladas com sucesso!" -ForegroundColor Green
} else {
    Write-Host "   ❌ Erro ao instalar dependências!" -ForegroundColor Red
    exit 1
}

# Concluído
Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "🎉 Instalação concluída com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "📖 Próximos passos:" -ForegroundColor Yellow
Write-Host "   1. Execute: npm run tauri:dev" -ForegroundColor White
Write-Host "   2. Configure sua API key nas configurações" -ForegroundColor White
Write-Host "   3. Comece a usar!" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentação:" -ForegroundColor Yellow
Write-Host "   - Guia Rápido: QUICKSTART.md" -ForegroundColor White
Write-Host "   - README: README.md" -ForegroundColor White
Write-Host "   - Desenvolvimento: DEVELOPMENT.md" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Boa sorte com seu AgenteAI!" -ForegroundColor Cyan


