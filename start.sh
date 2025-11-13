#!/bin/bash

# Script para iniciar o projeto Prim (Backend + Frontend)

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "🚀 Iniciando projeto Prim..."
echo ""

# Ativa o venv e inicia o backend
echo "📦 Iniciando Backend (Flask)..."
cd "$PROJECT_DIR"
source venv/bin/activate
python backend/app.py &
BACKEND_PID=$!
echo "✅ Backend iniciado (PID: $BACKEND_PID)"
echo ""

# Espera o backend estar pronto
sleep 2

# Inicia o frontend
echo "🎨 Iniciando Frontend (Vite)..."
cd "$PROJECT_DIR/frontend/frontend"
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend iniciado (PID: $FRONTEND_PID)"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ Sistema iniciado com sucesso!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🔗 Acesse em: http://localhost:5173"
echo ""
echo "Para parar, pressione Ctrl+C"
echo ""

# Mantém o script em execução
wait
