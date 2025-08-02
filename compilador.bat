@echo off
:: Mini Compilador - Script Ejecutable para Windows
:: Autor: Estudiante UTESA
:: Fecha: 2025

echo.
echo ========================================
echo    MINI COMPILADOR EN JAVASCRIPT
echo ========================================
echo.

:: Verificar que Node.js esté instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no está instalado en el sistema.
    echo Por favor, instala Node.js desde: https://nodejs.org/
    pause
    exit /b 1
)

:: Verificar que npm esté instalado
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm no está disponible.
    echo Por favor, reinstala Node.js.
    pause
    exit /b 1
)

:: Verificar si package.json existe
if not exist "package.json" (
    echo ERROR: No se encontró package.json
    echo Por favor, ejecuta este script desde el directorio del proyecto.
    pause
    exit /b 1
)

:: Instalar dependencias si es necesario
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
    if %errorlevel% neq 0 (
        echo ERROR: No se pudieron instalar las dependencias.
        pause
        exit /b 1
    )
    echo Dependencias instaladas correctamente.
    echo.
)

:menu
echo Selecciona una opción:
echo.
echo 1. Ejecutar ejemplos predefinidos
echo 2. Ejecutar pruebas unitarias
echo 3. Compilar archivo específico
echo 4. Ejecutar ejemplo 1 (Programa básico)
echo 5. Ejecutar ejemplo 2 (Función factorial)
echo 6. Ejecutar ejemplo 3 (Bucle while)
echo 7. Ver documentación técnica
echo 8. Salir
echo.
set /p opcion="Ingresa tu opción (1-8): "

if "%opcion%"=="1" goto ejemplos
if "%opcion%"=="2" goto pruebas
if "%opcion%"=="3" goto archivo
if "%opcion%"=="4" goto ejemplo1
if "%opcion%"=="5" goto ejemplo2
if "%opcion%"=="6" goto ejemplo3
if "%opcion%"=="7" goto documentacion
if "%opcion%"=="8" goto salir
echo Opción inválida. Intenta de nuevo.
echo.
goto menu

:ejemplos
echo.
echo Ejecutando ejemplos predefinidos...
echo ===================================
node src/compiler.js
echo.
pause
goto menu

:pruebas
echo.
echo Ejecutando pruebas unitarias...
echo ===============================
node test/test.js
echo.
pause
goto menu

:archivo
echo.
set /p archivo="Ingresa la ruta del archivo a compilar: "
if not exist "%archivo%" (
    echo ERROR: El archivo "%archivo%" no existe.
    echo.
    pause
    goto menu
)
echo.
echo Compilando archivo: %archivo%
echo =============================
node src/compiler.js "%archivo%"
echo.
pause
goto menu

:ejemplo1
echo.
echo Ejecutando Ejemplo 1: Programa básico
echo =====================================
node src/compiler.js test/examples/ejemplo1.txt
echo.
pause
goto menu

:ejemplo2
echo.
echo Ejecutando Ejemplo 2: Función factorial
echo =======================================
node src/compiler.js test/examples/ejemplo2.txt
echo.
pause
goto menu

:ejemplo3
echo.
echo Ejecutando Ejemplo 3: Bucle while
echo =================================
node src/compiler.js test/examples/ejemplo3.txt
echo.
pause
goto menu

:documentacion
echo.
echo Abriendo documentación técnica...
if exist "DOCUMENTACION_TECNICA.md" (
    start notepad "DOCUMENTACION_TECNICA.md"
) else (
    echo La documentación técnica no se encontró.
)
echo.
pause
goto menu

:salir
echo.
echo ¡Gracias por usar el Mini Compilador!
echo Proyecto desarrollado para UTESA
echo.
pause
exit /b 0
