@echo off
REM Script para iniciar o projeto Prim (Backend + Frontend) no Windows

setlocal enabledelayedexpansion

echo.
echo 🚀 Iniciando projeto Prim...
echo.

REM Ativa o venv e inicia o backend
echo 📦 Iniciando Backend (Flask)...
call venv\Scripts\activate.bat
start "Backend - Flask" python backend/app.py
echo ✅ Backend iniciado
echo.

REM Espera o backend estar pronto
timeout /t 2 /nobreak

REM Inicia o frontend
echo 🎨 Iniciando Frontend (Vite)...
cd frontend\frontend
start "Frontend - Vite" cmd /k npm run dev
cd ..\..
echo ✅ Frontend iniciado
echo.

echo ════════════════════════════════════════════
echo ✨ Sistema iniciado com sucesso!
echo ════════════════════════════════════════════
echo.
echo 🔗 Acesse em: http://localhost:5173
echo.
echo Para parar, feche as janelas de comando
echo.

pause
