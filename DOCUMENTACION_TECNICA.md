# Documentación Técnica del Mini Compilador

## Tabla de Contenidos
1. [Descripción General](#descripción-general)
2. [Arquitectura del Compilador](#arquitectura-del-compilador)
3. [Especificación del Lenguaje](#especificación-del-lenguaje)
4. [Implementación Técnica](#implementación-técnica)
5. [Pruebas y Validación](#pruebas-y-validación)
6. [Instalación y Uso](#instalación-y-uso)
7. [Ejemplos de Código](#ejemplos-de-código)

## Descripción General

Este proyecto implementa un **mini compilador completo** desarrollado en JavaScript que incluye todas las fases tradicionales de un compilador:

- **Analizador Léxico**: Conversión de código fuente a tokens
- **Analizador Sintáctico**: Construcción del Árbol de Sintaxis Abstracta (AST)
- **Analizador Semántico**: Verificación de la correctitud semántica
- **Tabla de Símbolos**: Gestión de variables, funciones y scopes
- **Generador de Código Intermedio**: Producción de código de tres direcciones

### Tecnologías Utilizadas
- **Lenguaje**: JavaScript (Node.js)
- **Dependencias**: readline-sync
- **Arquitectura**: Modular con separación de responsabilidades

## Arquitectura del Compilador

### Diagrama de Flujo
```
Código Fuente
      ↓
[Analizador Léxico] → Tokens
      ↓
[Analizador Sintáctico] → AST
      ↓
[Analizador Semántico] → AST Validado
      ↓
[Generador de Código] → Código Intermedio
```

### Componentes Principales

#### 1. Lexer (Analizador Léxico)
- **Archivo**: `src/lexer.js`
- **Responsabilidad**: Convertir código fuente en secuencia de tokens
- **Tokens Soportados**:
  - Palabras clave: `var`, `if`, `else`, `while`, `function`, `return`
  - Operadores: `+`, `-`, `*`, `/`, `=`, `==`, `!=`, `<`, `>`, `<=`, `>=`, `&&`, `||`, `!`
  - Delimitadores: `(`, `)`, `{`, `}`, `;`, `,`
  - Literales: números, strings, booleanos
  - Identificadores: nombres de variables y funciones

#### 2. Parser (Analizador Sintáctico)
- **Archivo**: `src/parser.js`
- **Responsabilidad**: Construir AST a partir de tokens
- **Gramática Implementada**:
  ```
  Program → Statement*
  Statement → VarDeclaration | Assignment | IfStatement | WhileStatement | FunctionDeclaration | Block
  Expression → LogicalOr
  LogicalOr → LogicalAnd ('||' LogicalAnd)*
  LogicalAnd → Equality ('&&' Equality)*
  Equality → Relational (('==' | '!=') Relational)*
  Relational → Additive (('<' | '>' | '<=' | '>=') Additive)*
  Additive → Multiplicative (('+' | '-') Multiplicative)*
  Multiplicative → Unary (('*' | '/') Unary)*
  Unary → ('!' | '-')? Primary
  Primary → NUMBER | STRING | BOOLEAN | IDENTIFIER | '(' Expression ')' | FunctionCall
  ```

#### 3. Semantic Analyzer (Analizador Semántico)
- **Archivo**: `src/semantic.js`
- **Responsabilidad**: Verificar correctitud semántica
- **Verificaciones**:
  - Declaración de variables antes de uso
  - Evitar doble declaración en mismo scope
  - Compatibilidad de tipos en operaciones
  - Return dentro de funciones
  - Variables no utilizadas/no inicializadas

#### 4. Symbol Table (Tabla de Símbolos)
- **Archivo**: `src/symbol-table.js`
- **Responsabilidad**: Gestionar información de símbolos
- **Características**:
  - Soporte para múltiples scopes
  - Información de tipos de datos
  - Seguimiento de uso e inicialización
  - Generación de variables temporales

#### 5. Code Generator (Generador de Código)
- **Archivo**: `src/code-generator.js`
- **Responsabilidad**: Generar código intermedio
- **Formato**: Código de tres direcciones
- **Optimizaciones**:
  - Eliminación de GOTOs innecesarios
  - Eliminación de etiquetas no referenciadas

## Especificación del Lenguaje

### Sintaxis BNF Completa

```bnf
<programa> ::= <declaracion>*

<declaracion> ::= <declaracion_variable>
                | <declaracion_funcion>
                | <statement>

<declaracion_variable> ::= "var" <identificador> ("=" <expresion>)? ";"

<declaracion_funcion> ::= "function" <identificador> "(" <lista_parametros>? ")" <bloque>

<lista_parametros> ::= <identificador> ("," <identificador>)*

<statement> ::= <asignacion>
              | <statement_if>
              | <statement_while>
              | <statement_return>
              | <bloque>
              | <expresion> ";"

<asignacion> ::= <identificador> "=" <expresion> ";"

<statement_if> ::= "if" "(" <expresion> ")" <statement> ("else" <statement>)?

<statement_while> ::= "while" "(" <expresion> ")" <statement>

<statement_return> ::= "return" <expresion>? ";"

<bloque> ::= "{" <statement>* "}"

<expresion> ::= <or_logico>

<or_logico> ::= <and_logico> ("||" <and_logico>)*

<and_logico> ::= <igualdad> ("&&" <igualdad>)*

<igualdad> ::= <relacional> (("==" | "!=") <relacional>)*

<relacional> ::= <aditiva> (("<" | ">" | "<=" | ">=") <aditiva>)*

<aditiva> ::= <multiplicativa> (("+" | "-") <multiplicativa>)*

<multiplicativa> ::= <unaria> (("*" | "/") <unaria>)*

<unaria> ::= ("!" | "-")? <primaria>

<primaria> ::= <numero>
             | <string>
             | <booleano>
             | <identificador>
             | <llamada_funcion>
             | "(" <expresion> ")"

<llamada_funcion> ::= <identificador> "(" <lista_argumentos>? ")"

<lista_argumentos> ::= <expresion> ("," <expresion>)*

<numero> ::= [0-9]+ ("." [0-9]+)?
<string> ::= '"' [^"]* '"'
<booleano> ::= "true" | "false"
<identificador> ::= [a-zA-Z_][a-zA-Z0-9_]*
```

### Tipos de Datos

1. **Números**: Enteros y decimales (`10`, `3.14`, `-5`)
2. **Strings**: Cadenas de texto (`"Hola mundo"`)
3. **Booleanos**: Valores lógicos (`true`, `false`)

### Operadores

#### Aritméticos
- `+`: Suma (también concatenación de strings)
- `-`: Resta
- `*`: Multiplicación
- `/`: División

#### Comparación
- `==`: Igualdad
- `!=`: Desigualdad
- `<`: Menor que
- `>`: Mayor que
- `<=`: Menor o igual
- `>=`: Mayor o igual

#### Lógicos
- `&&`: AND lógico
- `||`: OR lógico
- `!`: NOT lógico

### Precedencia de Operadores (de mayor a menor)
1. `()` - Paréntesis
2. `!`, `-` - Operadores unarios
3. `*`, `/` - Multiplicación y división
4. `+`, `-` - Suma y resta
5. `<`, `>`, `<=`, `>=` - Comparación
6. `==`, `!=` - Igualdad
7. `&&` - AND lógico
8. `||` - OR lógico
9. `=` - Asignación

## Implementación Técnica

### Estructura de Datos

#### Token
```javascript
class Token {
    constructor(type, value, line, column) {
        this.type = type;      // Tipo de token
        this.value = value;    // Valor del token
        this.line = line;      // Línea en código fuente
        this.column = column;  // Columna en código fuente
    }
}
```

#### Nodo AST
```javascript
class ASTNode {
    constructor(type, value = null) {
        this.type = type;         // Tipo de nodo
        this.value = value;       // Valor del nodo
        this.children = [];       // Nodos hijos
        this.line = null;         // Línea de código fuente
    }
}
```

#### Símbolo
```javascript
class Symbol {
    constructor(name, type, value = null, line = null, scope = 'global') {
        this.name = name;         // Nombre del símbolo
        this.type = type;         // Tipo: variable, function, parameter
        this.dataType = null;     // Tipo de dato: number, string, boolean
        this.value = value;       // Valor actual
        this.line = line;         // Línea de declaración
        this.scope = scope;       // Scope del símbolo
        this.initialized = false; // Si está inicializado
        this.used = false;        // Si ha sido usado
    }
}
```

#### Código de Tres Direcciones
```javascript
class ThreeAddressCode {
    constructor(operation, arg1 = null, arg2 = null, result = null) {
        this.operation = operation; // Operación (ADD, SUB, etc.)
        this.arg1 = arg1;          // Primer argumento
        this.arg2 = arg2;          // Segundo argumento
        this.result = result;      // Resultado
        this.label = null;         // Etiqueta opcional
    }
}
```

### Algoritmos Principales

#### Análisis Léxico
1. Recorrer carácter por carácter el código fuente
2. Identificar patrones de tokens usando expresiones regulares
3. Manejar espacios en blanco y comentarios
4. Generar lista de tokens con información de posición

#### Análisis Sintáctico (Recursive Descent Parser)
1. Implementar método para cada regla de la gramática
2. Usar precedencia de operadores para expresiones
3. Construir AST recursivamente
4. Manejar errores sintácticos con mensajes descriptivos

#### Análisis Semántico (Visitor Pattern)
1. Recorrer AST usando patrón visitor
2. Mantener tabla de símbolos actualizada
3. Verificar reglas semánticas en cada nodo
4. Acumular errores y advertencias

#### Generación de Código
1. Recorrer AST generando instrucciones de tres direcciones
2. Manejar estructuras de control con etiquetas
3. Generar variables temporales para expresiones complejas
4. Aplicar optimizaciones básicas

## Pruebas y Validación

### Casos de Prueba Implementados

1. **Declaraciones básicas**: Variables simples y asignaciones
2. **Expresiones aritméticas**: Operaciones con precedencia
3. **Estructuras if**: Condicionales con else
4. **Bucles while**: Iteraciones con condiciones
5. **Funciones**: Declaración, llamada y parámetros
6. **Errores léxicos**: Caracteres no válidos
7. **Errores sintácticos**: Estructura incorrecta
8. **Errores semánticos**: Variables no declaradas, doble declaración
9. **Expresiones booleanas**: Operadores lógicos
10. **Programas complejos**: Recursión y múltiples estructuras

### Métricas de Cobertura
- **100% de éxito** en todas las pruebas unitarias
- **Cobertura completa** de todas las fases del compilador
- **Detección robusta** de errores en todas las fases

## Instalación y Uso

### Requisitos del Sistema
- Node.js versión 12 o superior
- npm (incluido con Node.js)

### Instalación
```bash
git clone https://github.com/[usuario]/mini-compilador
cd mini-compilador
npm install
```

### Comandos Disponibles
```bash
# Ejecutar ejemplos predefinidos
npm start

# Ejecutar pruebas
npm test

# Compilar archivo específico
node src/compiler.js archivo.txt

# Ejecutar ejemplos específicos
npm run example1
npm run example2
npm run example3
```

### Opciones de Compilación
```javascript
const options = {
    showTokens: true,           // Mostrar tokens generados
    showAST: true,              // Mostrar AST
    showSymbolTable: true,      // Mostrar tabla de símbolos
    showSemanticAnalysis: true, // Mostrar análisis semántico
    showIntermediateCode: true, // Mostrar código intermedio
    optimize: true              // Aplicar optimizaciones
};
```

## Ejemplos de Código

### Ejemplo 1: Programa Básico
```javascript
// Declaraciones y operaciones básicas
var x;
var y;
var resultado;

x = 10;
y = 20;
resultado = x + y * 2;

if (resultado > 30) {
    resultado = resultado - 10;
}
```

### Ejemplo 2: Función Factorial
```javascript
// Función recursiva para calcular factorial
function factorial(n) {
    var resultado;
    if (n <= 1) {
        resultado = 1;
    } else {
        resultado = n * factorial(n - 1);
    }
    return resultado;
}

var numero;
var fact;
numero = 5;
fact = factorial(numero);
```

### Ejemplo 3: Bucle While
```javascript
// Bucle para sumar números
var i;
var suma;
var limite;

i = 0;
suma = 0;
limite = 10;

while (i < limite) {
    suma = suma + i;
    i = i + 1;
}

if (suma > 40) {
    suma = suma / 2;
}
```

### Salida del Compilador para Ejemplo 1

#### Tokens Generados
```
1. VAR: var (Línea: 2, Columna: 1)
2. IDENTIFIER: x (Línea: 2, Columna: 5)
3. SEMICOLON: ; (Línea: 2, Columna: 6)
...
```

#### AST Generado
```
PROGRAM
  VAR_DECLARATION
    IDENTIFIER: x
  VAR_DECLARATION
    IDENTIFIER: y
  ASSIGNMENT
    IDENTIFIER: x
    NUMBER: 10
...
```

#### Código Intermedio
```
001: x = 10
002: y = 20
003: t0 = y * 2
004: t1 = x + t0
005: resultado = t1
006: t2 = resultado > 30
007: IF_FALSE t2 GOTO L0
008: t3 = resultado - 10
009: resultado = t3
010: L0:
```

## Conclusiones

Este mini compilador demuestra la implementación completa de todas las fases tradicionales de compilación, proporcionando:

1. **Educación**: Excelente herramienta para entender compiladores
2. **Extensibilidad**: Arquitectura modular fácil de extender
3. **Robustez**: Manejo completo de errores en todas las fases
4. **Optimización**: Incluye optimizaciones básicas del código generado
5. **Documentación**: Completamente documentado y probado

El proyecto sirve como base sólida para el estudio de compiladores y puede extenderse para soportar características más avanzadas del lenguaje.
