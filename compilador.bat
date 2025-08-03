@echo off
:: Mini Compilador - Script Ejecutable para Windows
:: Autor: Estudiante UTESA
:: Fecha: 2025

title Mini Compilador JavaScript - UTESA
color 0A

echo.
echo ========================================
echo    MINI COMPILADOR EN JAVASCRIPT
echo ========================================
echo Proyecto desarrollado para UTESA
echo.

:: Verificar que Node.js esté instalado
echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Node.js no esta instalado en el sistema.
    echo Por favor, instala Node.js desde: https://nodejs.org/
    echo.
    echo Presiona cualquier tecla para salir...
    pause >nul
    exit /b 1
) else (
    echo ✓ Node.js encontrado
)

:: Verificar que npm esté instalado
echo Verificando npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ERROR: npm no esta disponible.
    echo Por favor, reinstala Node.js.
    echo.
    echo Presiona cualquier tecla para salir...
    pause >nul
    exit /b 1
) else (
    echo ✓ npm encontrado
)

:: Verificar si package.json existe
if not exist "package.json" (
    echo.
    echo ERROR: No se encontro package.json
    echo Por favor, ejecuta este script desde el directorio del proyecto.
    echo.
    echo Presiona cualquier tecla para salir...
    pause >nul
    exit /b 1
) else (
    echo ✓ package.json encontrado
)

:: Instalar dependencias si es necesario
if not exist "node_modules" (
    echo.
    echo Instalando dependencias...
    npm install
    if %errorlevel% neq 0 (
        echo.
        echo ERROR: No se pudieron instalar las dependencias.
        echo.
        echo Presiona cualquier tecla para salir...
        pause >nul
        exit /b 1
    )
    echo ✓ Dependencias instaladas correctamente.
) else (
    echo ✓ Dependencias ya instaladas
)

echo.
echo ========================================
echo          MENU PRINCIPAL
echo ========================================

:menu
echo.
echo Selecciona una opcion:
echo.
echo [1] Ejecutar ejemplos predefinidos
echo [2] Ejecutar pruebas unitarias
echo [3] Compilar archivo especifico
echo [4] Ejecutar ejemplo 1 (Programa basico)
echo [5] Ejecutar ejemplo 2 (Funcion factorial)
echo [6] Ejecutar ejemplo 3 (Bucle while)
echo [7] Ver documentacion tecnica
echo [8] Salir
echo.
set /p opcion="Ingresa tu opcion (1-8): "

:: Validar entrada
if "%opcion%"=="" (
    echo Debes ingresar una opcion valida.
    echo.
    goto menu
)

if "%opcion%"=="1" goto ejemplos
if "%opcion%"=="2" goto pruebas
if "%opcion%"=="3" goto archivo
if "%opcion%"=="4" goto ejemplo1
if "%opcion%"=="5" goto ejemplo2
if "%opcion%"=="6" goto ejemplo3
if "%opcion%"=="7" goto documentacion
if "%opcion%"=="8" goto salir

echo Opcion invalida. Intenta de nuevo.
echo.
timeout /t 2 /nobreak >nul
goto menu

:ejemplos
echo.
echo ========================================
echo      EJECUTANDO EJEMPLOS PREDEFINIDOS
echo ========================================
node src/compiler.js
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema ejecutando el compilador.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:pruebas
echo.
echo ========================================
echo       EJECUTANDO PRUEBAS UNITARIAS
echo ========================================
node test/test.js
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema ejecutando las pruebas.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:archivo
echo.
echo ========================================
echo        COMPILAR ARCHIVO ESPECIFICO
echo ========================================
set /p archivo="Ingresa la ruta del archivo a compilar: "
if "%archivo%"=="" (
    echo No ingresaste ningun archivo.
    echo.
    echo Presiona cualquier tecla para volver al menu...
    pause >nul
    goto menu
)
if not exist "%archivo%" (
    echo ERROR: El archivo "%archivo%" no existe.
    echo.
    echo Presiona cualquier tecla para volver al menu...
    pause >nul
    goto menu
)
echo.
echo Compilando archivo: %archivo%
echo =============================
node src/compiler.js "%archivo%"
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema compilando el archivo.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:ejemplo1
echo.
echo ========================================
echo     EJEMPLO 1: PROGRAMA BASICO
echo ========================================
node src/compiler.js test/examples/ejemplo1.txt
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema ejecutando el ejemplo 1.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:ejemplo2
echo.
echo ========================================
echo     EJEMPLO 2: FUNCION FACTORIAL
echo ========================================
node src/compiler.js test/examples/ejemplo2.txt
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema ejecutando el ejemplo 2.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:ejemplo3
echo.
echo ========================================
echo       EJEMPLO 3: BUCLE WHILE
echo ========================================
node src/compiler.js test/examples/ejemplo3.txt
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Hubo un problema ejecutando el ejemplo 3.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:documentacion
echo.
echo ========================================
echo       DOCUMENTACION TECNICA
echo ========================================
echo Abriendo documentacion tecnica...
if exist "DOCUMENTACION_TECNICA.md" (
    start notepad "DOCUMENTACION_TECNICA.md"
    echo Documentacion abierta en Notepad.
) else (
    echo La documentacion tecnica no se encontro.
)
echo.
echo Presiona cualquier tecla para volver al menu...
pause >nul
goto menu

:salir
echo.
echo ========================================
echo ¡Gracias por usar el Mini Compilador!
echo Proyecto desarrollado para UTESA
echo Autor: Estudiante UTESA
echo Fecha: Agosto 2025
echo ========================================
echo.
echo El programa se cerrara en 3 segundos...
timeout /t 3 /nobreak >nul
exit /b 0
