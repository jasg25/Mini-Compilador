/**
 * Compilador Principal - Integra todos los componentes
 */

const { Lexer } = require('./lexer');
const { Parser } = require('./parser');
const { SymbolTable } = require('./symbol-table');
const { SemanticAnalyzer } = require('./semantic');
const { CodeGenerator } = require('./code-generator');

class Compiler {
    constructor() {
        this.lexer = null;
        this.parser = null;
        this.symbolTable = new SymbolTable();
        this.semanticAnalyzer = new SemanticAnalyzer(this.symbolTable);
        this.codeGenerator = new CodeGenerator(this.symbolTable);
        this.tokens = [];
        this.ast = null;
        this.intermediateCode = [];
    }
    
    // Compilar código fuente completo
    compile(sourceCode, options = {}) {
        const {
            showTokens = true,
            showAST = true,
            showSymbolTable = true,
            showSemanticAnalysis = true,
            showIntermediateCode = true,
            optimize = true
        } = options;
        
        console.log('🚀 INICIANDO COMPILACIÓN...\n');
        console.log('Código fuente:');
        console.log('─'.repeat(40));
        console.log(sourceCode);
        console.log('─'.repeat(40));
        
        try {
            // 1. Análisis Léxico
            console.log('\n📝 Fase 1: Análisis Léxico');
            this.lexer = new Lexer(sourceCode);
            this.tokens = this.lexer.tokenize();
            
            if (showTokens) {
                this.lexer.printTokens();
            }
            
            // 2. Análisis Sintáctico
            console.log('📊 Fase 2: Análisis Sintáctico');
            this.parser = new Parser(this.tokens);
            this.ast = this.parser.parse();
            
            if (showAST) {
                this.parser.printAST(this.ast);
            }
            
            // 3. Análisis Semántico
            console.log('🔍 Fase 3: Análisis Semántico');
            const semanticResult = this.semanticAnalyzer.analyze(this.ast);
            
            if (showSemanticAnalysis) {
                this.semanticAnalyzer.print();
            }
            
            if (showSymbolTable) {
                this.symbolTable.print();
            }
            
            // Si hay errores semánticos, detener compilación
            if (!semanticResult.success) {
                console.log('❌ COMPILACIÓN FALLIDA: Errores semánticos encontrados');
                return {
                    success: false,
                    phase: 'semantic',
                    errors: semanticResult.errors,
                    warnings: semanticResult.warnings
                };
            }
            
            // 4. Generación de Código Intermedio
            console.log('⚙️  Fase 4: Generación de Código Intermedio');
            this.intermediateCode = this.codeGenerator.generate(this.ast);
            
            if (optimize) {
                this.codeGenerator.optimize();
            }
            
            if (showIntermediateCode) {
                this.codeGenerator.print();
            }
            
            console.log('✅ COMPILACIÓN EXITOSA!\n');
            
            return {
                success: true,
                tokens: this.tokens,
                ast: this.ast,
                symbolTable: this.symbolTable,
                intermediateCode: this.intermediateCode,
                warnings: semanticResult.warnings
            };
            
        } catch (error) {
            console.log(`❌ ERROR EN COMPILACIÓN: ${error.message}\n`);
            return {
                success: false,
                phase: this.getErrorPhase(error),
                error: error.message
            };
        }
    }
    
    // Determinar en qué fase ocurrió el error
    getErrorPhase(error) {
        const message = error.message.toLowerCase();
        if (message.includes('léxico') || message.includes('lexical')) {
            return 'lexical';
        } else if (message.includes('sintáctico') || message.includes('syntax')) {
            return 'syntax';
        } else if (message.includes('semántico') || message.includes('semantic')) {
            return 'semantic';
        } else {
            return 'unknown';
        }
    }
    
    // Compilar solo hasta cierta fase
    compileToPhase(sourceCode, phase) {
        console.log(`🎯 Compilando hasta fase: ${phase}\n`);
        
        try {
            // Análisis Léxico
            this.lexer = new Lexer(sourceCode);
            this.tokens = this.lexer.tokenize();
            this.lexer.printTokens();
            
            if (phase === 'lexical') return { success: true, tokens: this.tokens };
            
            // Análisis Sintáctico
            this.parser = new Parser(this.tokens);
            this.ast = this.parser.parse();
            this.parser.printAST(this.ast);
            
            if (phase === 'syntax') return { success: true, tokens: this.tokens, ast: this.ast };
            
            // Análisis Semántico
            const semanticResult = this.semanticAnalyzer.analyze(this.ast);
            this.semanticAnalyzer.print();
            this.symbolTable.print();
            
            if (phase === 'semantic') {
                return {
                    success: semanticResult.success,
                    tokens: this.tokens,
                    ast: this.ast,
                    symbolTable: this.symbolTable,
                    errors: semanticResult.errors,
                    warnings: semanticResult.warnings
                };
            }
            
            // Generación de Código
            if (!semanticResult.success) {
                throw new Error('No se puede generar código con errores semánticos');
            }
            
            this.intermediateCode = this.codeGenerator.generate(this.ast);
            this.codeGenerator.print();
            
            return {
                success: true,
                tokens: this.tokens,
                ast: this.ast,
                symbolTable: this.symbolTable,
                intermediateCode: this.intermediateCode,
                warnings: semanticResult.warnings
            };
            
        } catch (error) {
            console.log(`❌ ERROR: ${error.message}\n`);
            return { success: false, error: error.message };
        }
    }
    
    // Compilar archivo
    compileFile(filePath) {
        const fs = require('fs');
        
        try {
            const sourceCode = fs.readFileSync(filePath, 'utf8');
            console.log(`📂 Compilando archivo: ${filePath}\n`);
            return this.compile(sourceCode);
        } catch (error) {
            console.log(`❌ Error leyendo archivo: ${error.message}`);
            return { success: false, error: error.message };
        }
    }
    
    // Generar reporte de compilación
    generateReport(result) {
        console.log('\n📋 REPORTE DE COMPILACIÓN');
        console.log('═'.repeat(50));
        
        if (result.success) {
            console.log('Estado: ✅ EXITOSA');
            console.log(`Tokens generados: ${result.tokens ? result.tokens.length - 1 : 0}`); // -1 por EOF
            console.log(`Símbolos en tabla: ${result.symbolTable ? result.symbolTable.getAllSymbols().length : 0}`);
            console.log(`Instrucciones generadas: ${result.intermediateCode ? result.intermediateCode.length : 0}`);
            
            if (result.warnings && result.warnings.length > 0) {
                console.log(`Advertencias: ${result.warnings.length}`);
            }
        } else {
            console.log('Estado: ❌ FALLIDA');
            console.log(`Fase de error: ${result.phase}`);
            if (result.errors) {
                console.log(`Errores: ${result.errors.length}`);
            }
        }
        
        console.log('═'.repeat(50));
    }
    
    // Limpiar estado del compilador
    reset() {
        this.symbolTable.clear();
        this.tokens = [];
        this.ast = null;
        this.intermediateCode = [];
        this.lexer = null;
        this.parser = null;
    }
}

// Función principal para ejecutar el compilador
function main() {
    const compiler = new Compiler();
    
    // Ejemplos de código para probar
    const examples = [
        {
            name: "Programa Básico",
            code: `
                var x;
                var y;
                x = 10;
                y = x + 5;
                if (y > 10) {
                    x = y * 2;
                }
            `
        },
        {
            name: "Programa con Función",
            code: `
                function suma(a, b) {
                    var resultado;
                    resultado = a + b;
                    return resultado;
                }
                
                var x;
                var y;
                x = 5;
                y = 3;
                var total;
                total = suma(x, y);
            `
        },
        {
            name: "Programa con Bucle",
            code: `
                var i;
                var suma;
                i = 0;
                suma = 0;
                while (i < 10) {
                    suma = suma + i;
                    i = i + 1;
                }
            `
        }
    ];
    
    // Si se proporciona argumento de línea de comandos
    const args = process.argv.slice(2);
    if (args.length > 0) {
        const filePath = args[0];
        const result = compiler.compileFile(filePath);
        compiler.generateReport(result);
        return;
    }
    
    // Compilar ejemplos
    examples.forEach((example, index) => {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`EJEMPLO ${index + 1}: ${example.name}`);
        console.log('='.repeat(60));
        
        const result = compiler.compile(example.code);
        compiler.generateReport(result);
        
        compiler.reset();
        
        if (index < examples.length - 1) {
            console.log('\n' + '⏸️ '.repeat(20));
        }
    });
    
    console.log('\n🎉 Demostración completada!');
    console.log('Para compilar un archivo específico, ejecuta:');
    console.log('node src/compiler.js archivo.txt');
}

// Exportar para uso como módulo
module.exports = { Compiler };

// Ejecutar si es el archivo principal
if (require.main === module) {
    main();
}
