#!/bin/bash
# Mini Compilador - Script Ejecutable para Linux/Mac
# Autor: Estudiante UTESA
# Fecha: 2025

echo ""
echo "========================================"
echo "    MINI COMPILADOR EN JAVASCRIPT"
echo "========================================"
echo ""

# Verificar que Node.js esté instalado
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js no está instalado en el sistema."
    echo "Por favor, instala Node.js desde: https://nodejs.org/"
    exit 1
fi

# Verificar que npm esté instalado
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm no está disponible."
    echo "Por favor, reinstala Node.js."
    exit 1
fi

# Verificar si package.json existe
if [ ! -f "package.json" ]; then
    echo "ERROR: No se encontró package.json"
    echo "Por favor, ejecuta este script desde el directorio del proyecto."
    exit 1
fi

# Instalar dependencias si es necesario
if [ ! -d "node_modules" ]; then
    echo "Instalando dependencias..."
    npm install
    if [ $? -ne 0 ]; then
        echo "ERROR: No se pudieron instalar las dependencias."
        exit 1
    fi
    echo "Dependencias instaladas correctamente."
    echo ""
fi

show_menu() {
    echo "Selecciona una opción:"
    echo ""
    echo "1. Ejecutar ejemplos predefinidos"
    echo "2. Ejecutar pruebas unitarias"
    echo "3. Compilar archivo específico"
    echo "4. Ejecutar ejemplo 1 (Programa básico)"
    echo "5. Ejecutar ejemplo 2 (Función factorial)"
    echo "6. Ejecutar ejemplo 3 (Bucle while)"
    echo "7. Ver documentación técnica"
    echo "8. Salir"
    echo ""
    read -p "Ingresa tu opción (1-8): " opcion
}

while true; do
    show_menu
    
    case $opcion in
        1)
            echo ""
            echo "Ejecutando ejemplos predefinidos..."
            echo "==================================="
            node src/compiler.js
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        2)
            echo ""
            echo "Ejecutando pruebas unitarias..."
            echo "==============================="
            node test/test.js
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        3)
            echo ""
            read -p "Ingresa la ruta del archivo a compilar: " archivo
            if [ ! -f "$archivo" ]; then
                echo "ERROR: El archivo '$archivo' no existe."
                echo ""
                read -p "Presiona Enter para continuar..."
                continue
            fi
            echo ""
            echo "Compilando archivo: $archivo"
            echo "============================="
            node src/compiler.js "$archivo"
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        4)
            echo ""
            echo "Ejecutando Ejemplo 1: Programa básico"
            echo "====================================="
            node src/compiler.js test/examples/ejemplo1.txt
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        5)
            echo ""
            echo "Ejecutando Ejemplo 2: Función factorial"
            echo "======================================="
            node src/compiler.js test/examples/ejemplo2.txt
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        6)
            echo ""
            echo "Ejecutando Ejemplo 3: Bucle while"
            echo "================================="
            node src/compiler.js test/examples/ejemplo3.txt
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        7)
            echo ""
            echo "Abriendo documentación técnica..."
            if [ -f "DOCUMENTACION_TECNICA.md" ]; then
                if command -v less &> /dev/null; then
                    less DOCUMENTACION_TECNICA.md
                elif command -v more &> /dev/null; then
                    more DOCUMENTACION_TECNICA.md
                else
                    cat DOCUMENTACION_TECNICA.md
                fi
            else
                echo "La documentación técnica no se encontró."
            fi
            echo ""
            read -p "Presiona Enter para continuar..."
            ;;
        8)
            echo ""
            echo "¡Gracias por usar el Mini Compilador!"
            echo "Proyecto desarrollado para UTESA"
            echo ""
            exit 0
            ;;
        *)
            echo "Opción inválida. Intenta de nuevo."
            echo ""
            ;;
    esac
done
