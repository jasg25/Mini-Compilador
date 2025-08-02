/**
 * Pruebas del Mini Compilador
 */

const { Compiler } = require('../src/compiler');

function runTests() {
    console.log('🧪 EJECUTANDO PRUEBAS DEL COMPILADOR\n');
    
    const compiler = new Compiler();
    let passedTests = 0;
    let totalTests = 0;
    
    // Test 1: Declaraciones básicas
    console.log('Test 1: Declaraciones básicas');
    totalTests++;
    try {
        const result = compiler.compile(`
            var x;
            var y;
            x = 5;
            y = 10;
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 2: Expresiones aritméticas
    console.log('Test 2: Expresiones aritméticas');
    totalTests++;
    try {
        const result = compiler.compile(`
            var a;
            var b;
            var c;
            a = 10;
            b = 20;
            c = a + b * 2 - 5;
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 3: Estructura if
    console.log('Test 3: Estructura if');
    totalTests++;
    try {
        const result = compiler.compile(`
            var x;
            x = 15;
            if (x > 10) {
                x = x + 5;
            } else {
                x = x - 5;
            }
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 4: Bucle while
    console.log('Test 4: Bucle while');
    totalTests++;
    try {
        const result = compiler.compile(`
            var i;
            var suma;
            i = 0;
            suma = 0;
            while (i < 5) {
                suma = suma + i;
                i = i + 1;
            }
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 5: Función simple
    console.log('Test 5: Función simple');
    totalTests++;
    try {
        const result = compiler.compile(`
            function multiplicar(a, b) {
                var resultado;
                resultado = a * b;
                return resultado;
            }
            
            var x;
            var y;
            x = 3;
            y = 4;
            var producto;
            producto = multiplicar(x, y);
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 6: Error - Variable no declarada
    console.log('Test 6: Error - Variable no declarada');
    totalTests++;
    try {
        const result = compiler.compile(`
            var x;
            x = 5;
            y = 10; // Error: y no declarada
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (!result.success) {
            console.log('✅ PASÓ (Error detectado correctamente)\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ (Error no detectado)\n');
        }
    } catch (error) {
        console.log('✅ PASÓ (Error detectado correctamente)\n');
        passedTests++;
    }
    compiler.reset();
    
    // Test 7: Error - Doble declaración
    console.log('Test 7: Error - Doble declaración');
    totalTests++;
    try {
        const result = compiler.compile(`
            var x;
            var x; // Error: doble declaración
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (!result.success) {
            console.log('✅ PASÓ (Error detectado correctamente)\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ (Error no detectado)\n');
        }
    } catch (error) {
        console.log('✅ PASÓ (Error detectado correctamente)\n');
        passedTests++;
    }
    compiler.reset();
    
    // Test 8: Error sintáctico
    console.log('Test 8: Error sintáctico');
    totalTests++;
    try {
        const result = compiler.compile(`
            var x
            x = 5; // Error: falta punto y coma en declaración
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (!result.success) {
            console.log('✅ PASÓ (Error detectado correctamente)\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ (Error no detectado)\n');
        }
    } catch (error) {
        console.log('✅ PASÓ (Error detectado correctamente)\n');
        passedTests++;
    }
    compiler.reset();
    
    // Test 9: Expresiones booleanas
    console.log('Test 9: Expresiones booleanas');
    totalTests++;
    try {
        const result = compiler.compile(`
            var a;
            var b;
            var resultado;
            a = true;
            b = false;
            resultado = a && b || !a;
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Test 10: Programa complejo
    console.log('Test 10: Programa complejo');
    totalTests++;
    try {
        const result = compiler.compile(`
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
        `, { 
            showTokens: false, 
            showAST: false, 
            showSymbolTable: false, 
            showSemanticAnalysis: false, 
            showIntermediateCode: false 
        });
        
        if (result.success) {
            console.log('✅ PASÓ\n');
            passedTests++;
        } else {
            console.log('❌ FALLÓ\n');
        }
    } catch (error) {
        console.log(`❌ FALLÓ: ${error.message}\n`);
    }
    compiler.reset();
    
    // Resumen de pruebas
    console.log('=' * 50);
    console.log('📊 RESUMEN DE PRUEBAS');
    console.log('=' * 50);
    console.log(`Total de pruebas: ${totalTests}`);
    console.log(`Pruebas exitosas: ${passedTests}`);
    console.log(`Pruebas fallidas: ${totalTests - passedTests}`);
    console.log(`Porcentaje de éxito: ${((passedTests / totalTests) * 100).toFixed(1)}%`);
    
    if (passedTests === totalTests) {
        console.log('\n🎉 ¡TODAS LAS PRUEBAS PASARON!');
    } else {
        console.log('\n⚠️  Algunas pruebas fallaron');
    }
}

// Ejecutar pruebas si es el archivo principal
if (require.main === module) {
    runTests();
}

module.exports = { runTests };
