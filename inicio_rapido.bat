@echo off
title Mini Compilador - Inicio Rapido
color 0A

echo.
echo ==========================================
echo     MINI COMPILADOR - INICIO RAPIDO
echo ==========================================
echo.

:: Cambiar al directorio del script
cd /d "%~dp0"

:: Verificar Node.js
echo Verificando requisitos...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado.
    echo.
    echo Descarga Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: Instalar dependencias si es necesario
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo.
echo Ejecutando el compilador...
echo.

:: Ejecutar directamente los ejemplos
node src/compiler.js

echo.
echo ==========================================
echo Presiona cualquier tecla para salir...
pause >nul
