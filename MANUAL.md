# Manual de Uso del Mini Compilador

## Descripción
Este mini compilador implementa un compilador completo en JavaScript con todas las fases de compilación tradicionales.

## Instalación y Configuración

1. Navegar al directorio del proyecto:
```bash
cd Mini_compilador
```

2. Instalar dependencias:
```bash
npm install
```

## Uso del Compilador

### Ejecutar con Ejemplos Predefinidos
```bash
npm start
# o
node src/compiler.js
```

### Compilar un Archivo Específico
```bash
node src/compiler.js ruta/al/archivo.txt
```

### Ejecutar Pruebas
```bash
npm test
# o
node test/test.js
```

## Sintaxis del Lenguaje Soportado

### Declaración de Variables
```javascript
var x;
var y;
var nombre;
```

### Asignaciones
```javascript
x = 10;
y = x + 5;
nombre = "Juan";
```

### Tipos de Datos
- Números: `10`, `3.14`, `-5`
- Strings: `"Hola mundo"`
- Booleanos: `true`, `false`

### Operadores Aritméticos
```javascript
resultado = a + b;
resultado = a - b;
resultado = a * b;
resultado = a / b;
```

### Operadores de Comparación
```javascript
if (x > 10) { ... }
if (x < 5) { ... }
if (x >= y) { ... }
if (x <= y) { ... }
if (x == y) { ... }
if (x != y) { ... }
```

### Operadores Lógicos
```javascript
if (a && b) { ... }
if (a || b) { ... }
if (!a) { ... }
```

### Estructuras de Control

#### If-Else
```javascript
if (condicion) {
    // código
} else {
    // código alternativo
}
```

#### Bucle While
```javascript
while (condicion) {
    // código del bucle
}
```

### Funciones
```javascript
function nombre(parametro1, parametro2) {
    var resultado;
    resultado = parametro1 + parametro2;
    return resultado;
}

var valor;
valor = nombre(5, 3);
```

### Comentarios
```javascript
// Esto es un comentario de línea
var x; // Comentario al final de línea
```

## Ejemplos Incluidos

1. **ejemplo1.txt**: Programa básico con variables y operaciones
2. **ejemplo2.txt**: Función factorial recursiva
3. **ejemplo3.txt**: Bucle while para sumar números
4. **ejemplo_errores.txt**: Programa con errores para probar análisis semántico

## Fases del Compilador

### 1. Análisis Léxico
- Convierte el código fuente en tokens
- Identifica palabras clave, operadores, identificadores, números, etc.
- Maneja comentarios y espacios en blanco

### 2. Análisis Sintáctico
- Construye el Árbol de Sintaxis Abstracta (AST)
- Verifica la estructura sintáctica del programa
- Implementa precedencia de operadores

### 3. Análisis Semántico
- Verifica la correctitud semántica
- Comprueba declaración y uso de variables
- Verifica compatibilidad de tipos
- Detecta variables no utilizadas

### 4. Tabla de Símbolos
- Gestiona información sobre variables y funciones
- Maneja diferentes scopes (global, función, bloque)
- Almacena tipos de datos y valores

### 5. Generación de Código Intermedio
- Genera código de tres direcciones
- Implementa optimizaciones básicas
- Maneja estructuras de control y llamadas a función

## Salida del Compilador

El compilador muestra:
- Tokens generados (Análisis Léxico)
- Árbol de Sintaxis Abstracta (Análisis Sintáctico)
- Resultados del análisis semántico
- Tabla de símbolos completa
- Código intermedio generado
- Reporte final de compilación

## Detección de Errores

### Errores Léxicos
- Caracteres no reconocidos
- Strings no cerrados

### Errores Sintácticos
- Tokens inesperados
- Estructura incorrecta

### Errores Semánticos
- Variables no declaradas
- Doble declaración
- Tipos incompatibles
- Return fuera de función

## Optimizaciones

El compilador incluye optimizaciones básicas:
- Eliminación de GOTOs innecesarios
- Eliminación de etiquetas no referenciadas

## Personalización

Para extender el compilador:

1. **Nuevos tokens**: Editar `src/lexer.js`
2. **Nueva sintaxis**: Editar `src/parser.js`
3. **Nuevas reglas semánticas**: Editar `src/semantic.js`
4. **Nuevas optimizaciones**: Editar `src/code-generator.js`

## Estructura de Archivos

```
Mini_compilador/
├── src/
│   ├── lexer.js          # Analizador Léxico
│   ├── parser.js         # Analizador Sintáctico
│   ├── semantic.js       # Analizador Semántico
│   ├── symbol-table.js   # Tabla de Símbolos
│   ├── code-generator.js # Generador de Código
│   └── compiler.js       # Compilador Principal
├── test/
│   ├── test.js          # Pruebas
│   └── examples/        # Ejemplos de código
├── package.json
└── README.md
```
