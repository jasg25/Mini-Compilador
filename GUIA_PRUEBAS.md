# Guía de Pruebas del Mini Compilador

## Tabla de Contenidos
1. [Introducción](#introducción)
2. [Configuración del Entorno](#configuración-del-entorno)
3. [Pruebas Unitarias](#pruebas-unitarias)
4. [Pruebas de Integración](#pruebas-de-integración)
5. [Pruebas de Errores](#pruebas-de-errores)
6. [Casos de Prueba Específicos](#casos-de-prueba-específicos)
7. [Resultados Esperados](#resultados-esperados)

## Introducción

Esta guía proporciona instrucciones detalladas para probar todas las funcionalidades del mini compilador, incluyendo casos de éxito y manejo de errores.

## Configuración del Entorno

### Prerrequisitos
```bash
# Verificar versión de Node.js (requiere v12+)
node --version

# Clonar o descargar el proyecto
cd Mini_compilador

# Instalar dependencias
npm install
```

### Verificación de Instalación
```bash
# Ejecutar pruebas básicas
npm test

# Si todas las pruebas pasan, el entorno está configurado correctamente
```

## Pruebas Unitarias

### Ejecutar Todas las Pruebas
```bash
npm test
```

### Pruebas Individuales por Componente

#### 1. Prueba del Analizador Léxico
```bash
# Crear archivo de prueba: test_lexer.js
node -e "
const { Lexer } = require('./src/lexer');
const lexer = new Lexer('var x = 10;');
const tokens = lexer.tokenize();
lexer.printTokens();
"
```

#### 2. Prueba del Analizador Sintáctico
```bash
# Crear archivo de prueba: test_parser.js
node -e "
const { Lexer } = require('./src/lexer');
const { Parser } = require('./src/parser');
const lexer = new Lexer('var x = 10;');
const tokens = lexer.tokenize();
const parser = new Parser(tokens);
const ast = parser.parse();
parser.printAST(ast);
"
```

#### 3. Prueba del Analizador Semántico
```bash
# Crear archivo de prueba: test_semantic.js
node -e "
const { Compiler } = require('./src/compiler');
const compiler = new Compiler();
const result = compiler.compileToPhase('var x; x = 10;', 'semantic');
console.log('Resultado:', result.success);
"
```

## Pruebas de Integración

### Prueba 1: Programa Básico Completo
```bash
# Crear archivo: test_basic.txt
echo 'var x; var y; x = 10; y = x + 5;' > test_basic.txt
node src/compiler.js test_basic.txt
```

**Resultado Esperado:**
- ✅ Análisis léxico exitoso
- ✅ AST generado correctamente
- ✅ Sin errores semánticos
- ✅ Código intermedio generado

### Prueba 2: Función con Parámetros
```bash
# Crear archivo: test_function.txt
cat > test_function.txt << 'EOF'
function suma(a, b) {
    var resultado;
    resultado = a + b;
    return resultado;
}
var total;
total = suma(5, 3);
EOF

node src/compiler.js test_function.txt
```

### Prueba 3: Estructuras de Control
```bash
# Crear archivo: test_control.txt
cat > test_control.txt << 'EOF'
var i;
var suma;
i = 0;
suma = 0;
while (i < 5) {
    if (i > 2) {
        suma = suma + i;
    }
    i = i + 1;
}
EOF

node src/compiler.js test_control.txt
```

## Pruebas de Errores

### Error Léxico: Carácter No Válido
```bash
# Crear archivo con error léxico
echo 'var x = 10@;' > test_lexical_error.txt
node src/compiler.js test_lexical_error.txt
```

**Resultado Esperado:**
```
❌ ERROR EN COMPILACIÓN: Error léxico: Carácter desconocido '@'
```

### Error Sintáctico: Falta Punto y Coma
```bash
# Crear archivo con error sintáctico
echo 'var x = 10 var y = 5;' > test_syntax_error.txt
node src/compiler.js test_syntax_error.txt
```

**Resultado Esperado:**
```
❌ ERROR EN COMPILACIÓN: Error sintáctico: Se esperaba SEMICOLON
```

### Error Semántico: Variable No Declarada
```bash
# Crear archivo con error semántico
cat > test_semantic_error.txt << 'EOF'
var x;
x = 10;
y = 20;
EOF

node src/compiler.js test_semantic_error.txt
```

**Resultado Esperado:**
```
❌ Error semántico: Variable 'y' no declarada
```

### Error Semántico: Doble Declaración
```bash
# Crear archivo con doble declaración
cat > test_double_declaration.txt << 'EOF'
var x;
var x;
EOF

node src/compiler.js test_double_declaration.txt
```

## Casos de Prueba Específicos

### Caso 1: Precedencia de Operadores
```javascript
// Archivo: test_precedence.txt
var resultado;
resultado = 2 + 3 * 4;  // Debe ser 14, no 20
```

**Comando:**
```bash
echo 'var resultado; resultado = 2 + 3 * 4;' > test_precedence.txt
node src/compiler.js test_precedence.txt
```

**Verificación:** El código intermedio debe mostrar:
```
t0 = 3 * 4
t1 = 2 + t0
resultado = t1
```

### Caso 2: Operadores Lógicos con Cortocircuito
```javascript
// Archivo: test_logical.txt
var a; var b; var resultado;
a = true;
b = false;
resultado = a && b || !a;
```

**Comando:**
```bash
cat > test_logical.txt << 'EOF'
var a; var b; var resultado;
a = true;
b = false;
resultado = a && b || !a;
EOF

node src/compiler.js test_logical.txt
```

### Caso 3: Función Recursiva
```javascript
// Archivo: test_recursion.txt
function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
var result;
result = factorial(5);
```

**Comando:**
```bash
cat > test_recursion.txt << 'EOF'
function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
var result;
result = factorial(5);
EOF

node src/compiler.js test_recursion.txt
```

### Caso 4: Scopes Anidados
```javascript
// Archivo: test_scopes.txt
var global_var;
global_var = 10;

function test_function(param) {
    var local_var;
    local_var = param + global_var;
    
    if (local_var > 15) {
        var block_var;
        block_var = local_var * 2;
        return block_var;
    }
    return local_var;
}

var resultado;
resultado = test_function(8);
```

## Resultados Esperados

### Compilación Exitosa - Métricas
Cuando un programa se compila exitosamente, debe mostrar:

```
✅ COMPILACIÓN EXITOSA!

📋 REPORTE DE COMPILACIÓN
══════════════════════════════════════════════════
Estado: ✅ EXITOSA
Tokens generados: [número]
Símbolos en tabla: [número]
Instrucciones generadas: [número]
Advertencias: [número] (opcional)
══════════════════════════════════════════════════
```

### Fases de Salida Detallada

#### 1. Análisis Léxico
```
=== ANÁLISIS LÉXICO ===
Tokens generados:
1. VAR: var (Línea: 1, Columna: 1)
2. IDENTIFIER: x (Línea: 1, Columna: 5)
3. SEMICOLON: ; (Línea: 1, Columna: 6)
...
========================
```

#### 2. Análisis Sintáctico
```
=== ÁRBOL DE SINTAXIS ABSTRACTA ===
PROGRAM
  VAR_DECLARATION
    IDENTIFIER: x
  ASSIGNMENT
    IDENTIFIER: x
    NUMBER: 10
===================================
```

#### 3. Análisis Semántico
```
=== ANÁLISIS SEMÁNTICO ===
✅ Análisis semántico completado sin errores

⚠️  Advertencias:
   1. Variable 'y' declarada pero no utilizada (línea 2)
==========================
```

#### 4. Tabla de Símbolos
```
=== TABLA DE SÍMBOLOS ===

Scope: global
────────────────────────────────────────────────────────────
Nombre    Tipo        Tipo Dato   Valor   Línea   Init   Usado
────────────────────────────────────────────────────────────
x         variable    number      null    1       Sí     Sí
y         variable    unknown     null    2       No     No
==========================
```

#### 5. Código Intermedio
```
=== CÓDIGO INTERMEDIO ===
Código de tres direcciones generado:
────────────────────────────────────────
001: x = 10
002: t0 = x + 5
003: y = t0
────────────────────────────────────────
Total de instrucciones: 3
==========================
```

## Automatización de Pruebas

### Script de Pruebas Completas
```bash
#!/bin/bash
# Archivo: run_all_tests.sh

echo "🧪 EJECUTANDO BATERÍA COMPLETA DE PRUEBAS"
echo "=========================================="

# Pruebas unitarias
echo "1. Ejecutando pruebas unitarias..."
npm test
if [ $? -eq 0 ]; then
    echo "✅ Pruebas unitarias: EXITOSAS"
else
    echo "❌ Pruebas unitarias: FALLIDAS"
    exit 1
fi

# Pruebas de ejemplos
echo "2. Ejecutando ejemplos predefinidos..."
npm run example1 > /dev/null 2>&1 && echo "✅ Ejemplo 1: OK"
npm run example2 > /dev/null 2>&1 && echo "✅ Ejemplo 2: OK"
npm run example3 > /dev/null 2>&1 && echo "✅ Ejemplo 3: OK"

# Pruebas de errores
echo "3. Verificando detección de errores..."
echo 'var x = 10@;' > temp_error.txt
node src/compiler.js temp_error.txt > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "✅ Detección de errores: OK"
else
    echo "❌ Detección de errores: FALLIDA"
fi
rm -f temp_error.txt

echo "🎉 TODAS LAS PRUEBAS COMPLETADAS"
```

### Uso del Script
```bash
chmod +x run_all_tests.sh
./run_all_tests.sh
```

## Métricas de Rendimiento

### Tiempo de Compilación
Para medir el rendimiento del compilador:

```bash
# Medir tiempo de compilación
time node src/compiler.js test/examples/ejemplo2.txt

# Resultado esperado: < 1 segundo para archivos pequeños
```

### Memoria Utilizada
```bash
# Monitorear uso de memoria
node --inspect src/compiler.js test/examples/ejemplo2.txt
```

## Solución de Problemas Comunes

### Error: "Cannot find module"
```bash
# Solución: Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "Permission denied"
```bash
# Solución: Verificar permisos
chmod +x src/compiler.js
```

### Errores de Sintaxis en Ejemplos
```bash
# Verificar codificación de archivos
file test/examples/ejemplo1.txt
# Debe mostrar: ASCII text
```

## Conclusión

Esta guía proporciona una cobertura completa para probar el mini compilador. Siguiendo estos pasos, se puede verificar que todas las funcionalidades trabajen correctamente y que el manejo de errores sea robusto.

Para reportar problemas o contribuir con nuevas pruebas, consulte la documentación del proyecto en GitHub.
