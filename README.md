# Mini Compilador en JavaScript

![Node.js](https://img.shields.io/badge/Node.js-v12+-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Tests](https://img.shields.io/badge/Tests-100%25%20Pass-brightgreen.svg)

## 📖 Descripción

Un **mini compilador completo** implementado en JavaScript que demuestra todas las fases tradicionales de compilación. Este proyecto educativo incluye analizador léxico, sintáctico, semántico, tabla de símbolos y generador de código intermedio.

## ✨ Características

- **🔍 Analizador Léxico**: Convierte código fuente en tokens
- **📊 Analizador Sintáctico**: Construye Árbol de Sintaxis Abstracta (AST)
- **🧠 Analizador Semántico**: Verifica correctitud semántica
- **📋 Tabla de Símbolos**: Gestiona variables, funciones y scopes
- **⚙️ Generador de Código**: Produce código intermedio de tres direcciones
- **🔧 Optimizaciones**: Incluye optimizaciones básicas
- **✅ Pruebas Completas**: 100% de cobertura en pruebas

## 🚀 Instalación Rápida

```bash
# Clonar el repositorio
git clone https://github.com/[tu-usuario]/mini-compilador.git
cd mini-compilador

# Instalar dependencias
npm install

# Ejecutar ejemplos
npm start
```

## 💻 Uso

### Ejecutar Ejemplos Predefinidos
```bash
npm start
```

### Compilar Archivo Específico
```bash
node src/compiler.js archivo.txt
```

### Ejecutar Pruebas
```bash
npm test
```

### Ejecutar Ejemplos Específicos
```bash
npm run example1  # Programa básico
npm run example2  # Función factorial
npm run example3  # Bucle while
```

## 📝 Sintaxis del Lenguaje

### Declaraciones de Variables
```javascript
var x;
var y;
var nombre;
```

### Asignaciones y Expresiones
```javascript
x = 10;
y = x + 5 * 2;
resultado = (a + b) / 2;
```

### Estructuras de Control
```javascript
// Condicionales
if (x > 10) {
    y = x * 2;
} else {
    y = x / 2;
}

// Bucles
while (i < 10) {
    suma = suma + i;
    i = i + 1;
}
```

### Funciones
```javascript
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

## 🏗️ Arquitectura

```
Código Fuente → [Lexer] → Tokens → [Parser] → AST → [Semantic] → AST Validado → [CodeGen] → Código Intermedio
                                                  ↑
                                            Tabla de Símbolos
```

### Componentes Principales

| Componente | Archivo | Responsabilidad |
|------------|---------|-----------------|
| **Lexer** | `src/lexer.js` | Análisis léxico y tokenización |
| **Parser** | `src/parser.js` | Análisis sintáctico y construcción de AST |
| **Semantic** | `src/semantic.js` | Análisis semántico y verificación de tipos |
| **SymbolTable** | `src/symbol-table.js` | Gestión de símbolos y scopes |
| **CodeGenerator** | `src/code-generator.js` | Generación de código intermedio |
| **Compiler** | `src/compiler.js` | Orquestador principal |

## 📊 Ejemplo de Salida

### Código Fuente
```javascript
var x;
x = 10;
if (x > 5) {
    x = x * 2;
}
```

### Tokens Generados
```
1. VAR: var (Línea: 1, Columna: 1)
2. IDENTIFIER: x (Línea: 1, Columna: 5)
3. SEMICOLON: ; (Línea: 1, Columna: 6)
...
```

### AST Generado
```
PROGRAM
  VAR_DECLARATION
    IDENTIFIER: x
  ASSIGNMENT
    IDENTIFIER: x
    NUMBER: 10
  IF_STATEMENT
    BINARY_OP: >
      IDENTIFIER: x
      NUMBER: 5
    BLOCK
      ASSIGNMENT
        IDENTIFIER: x
        BINARY_OP: *
          IDENTIFIER: x
          NUMBER: 2
```

### Código Intermedio
```
001: x = 10
002: t0 = x > 5
003: IF_FALSE t0 GOTO L0
004: t1 = x * 2
005: x = t1
006: L0:
```

## 🧪 Pruebas

El proyecto incluye una suite completa de pruebas:

```bash
# Ejecutar todas las pruebas
npm test

# Resultado esperado
🧪 EJECUTANDO PRUEBAS DEL COMPILADOR
✅ Test 1: Declaraciones básicas - PASÓ
✅ Test 2: Expresiones aritméticas - PASÓ
✅ Test 3: Estructura if - PASÓ
✅ Test 4: Bucle while - PASÓ
✅ Test 5: Función simple - PASÓ
✅ Test 6: Error - Variable no declarada - PASÓ
✅ Test 7: Error - Doble declaración - PASÓ
✅ Test 8: Error sintáctico - PASÓ
✅ Test 9: Expresiones booleanas - PASÓ
✅ Test 10: Programa complejo - PASÓ

📊 RESUMEN DE PRUEBAS
Total de pruebas: 10
Pruebas exitosas: 10
Porcentaje de éxito: 100.0%
🎉 ¡TODAS LAS PRUEBAS PASARON!
```

## 📚 Documentación

- **[Documentación Técnica](DOCUMENTACION_TECNICA.md)**: Arquitectura detallada y especificaciones
- **[Guía de Pruebas](GUIA_PRUEBAS.md)**: Instrucciones completas para testing
- **[Manual de Usuario](MANUAL.md)**: Guía de uso y ejemplos

## 🗂️ Estructura del Proyecto

```
Mini_compilador/
├── src/                      # Código fuente
│   ├── lexer.js             # Analizador Léxico
│   ├── parser.js            # Analizador Sintáctico
│   ├── semantic.js          # Analizador Semántico
│   ├── symbol-table.js      # Tabla de Símbolos
│   ├── code-generator.js    # Generador de Código
│   └── compiler.js          # Compilador Principal
├── test/                     # Pruebas y ejemplos
│   ├── test.js              # Suite de pruebas
│   └── examples/            # Archivos de ejemplo
├── docs/                     # Documentación
├── package.json             # Configuración del proyecto
├── README.md               # Este archivo
└── .gitignore              # Archivos ignorados por Git
```

## 🛠️ Desarrollo

### Prerrequisitos
- Node.js v12 o superior
- npm (incluido con Node.js)

### Instalación para Desarrollo
```bash
git clone https://github.com/[tu-usuario]/mini-compilador.git
cd mini-compilador
npm install
```

### Scripts Disponibles
```bash
npm start          # Ejecutar compilador con ejemplos
npm test           # Ejecutar pruebas
npm run example1   # Ejecutar ejemplo 1
npm run example2   # Ejecutar ejemplo 2
npm run example3   # Ejecutar ejemplo 3
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

- **Estudiante UTESA** - *Desarrollo inicial* - [GitHub](https://github.com/[tu-usuario])

## 🙏 Agradecimientos

- Inspirado en los principios de diseño de compiladores clásicos
- Implementado como proyecto educativo para UTESA
- Gracias a la comunidad de JavaScript por las herramientas utilizadas

## 📈 Estado del Proyecto

- ✅ Analizador Léxico - Completo
- ✅ Analizador Sintáctico - Completo
- ✅ Analizador Semántico - Completo
- ✅ Tabla de Símbolos - Completo
- ✅ Generador de Código - Completo
- ✅ Pruebas - 100% Cobertura
- ✅ Documentación - Completa

## 🔮 Futuras Mejoras

- [ ] Soporte para arrays
- [ ] Funciones con múltiples tipos de retorno
- [ ] Optimizaciones avanzadas
- [ ] Generación de código ejecutable
- [ ] Interfaz gráfica de usuario
- [ ] Soporte para imports/exports

---

**📧 Contacto**: Para preguntas o sugerencias, abre un issue en GitHub.
