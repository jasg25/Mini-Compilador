/**
 * Analizador Semántico - Verifica la semántica del programa
 */

class SemanticAnalyzer {
    constructor(symbolTable) {
        this.symbolTable = symbolTable;
        this.errors = [];
        this.warnings = [];
        this.currentFunction = null;
    }
    
    // Analizar el AST completo
    analyze(ast) {
        this.errors = [];
        this.warnings = [];
        
        try {
            this.visit(ast);
            
            // Verificar variables no utilizadas y no inicializadas
            this.checkUnusedVariables();
            this.checkUninitializedVariables();
            
            return {
                success: this.errors.length === 0,
                errors: this.errors,
                warnings: this.warnings
            };
        } catch (error) {
            this.errors.push(error.message);
            return {
                success: false,
                errors: this.errors,
                warnings: this.warnings
            };
        }
    }
    
    // Visitar nodos del AST
    visit(node) {
        if (!node) return null;
        
        const methodName = `visit${node.type}`;
        if (typeof this[methodName] === 'function') {
            return this[methodName](node);
        } else {
            // Visitar hijos por defecto
            node.children.forEach(child => this.visit(child));
        }
    }
    
    // Programa principal
    visitPROGRAM(node) {
        node.children.forEach(child => this.visit(child));
    }
    
    // Declaración de variable
    visitVAR_DECLARATION(node) {
        const nameNode = node.children[0];
        const varName = nameNode.value;
        
        try {
            // Declarar en tabla de símbolos
            const symbol = this.symbolTable.declare(varName, 'variable', nameNode.line);
            
            // Si tiene inicialización
            if (node.children.length > 1) {
                const initExpr = node.children[1];
                const exprType = this.visit(initExpr);
                
                // Asignar valor y tipo
                this.symbolTable.assign(varName, null, nameNode.line, exprType);
                symbol.dataType = exprType;
            }
        } catch (error) {
            this.errors.push(error.message);
        }
    }
    
    // Asignación
    visitASSIGNMENT(node) {
        const nameNode = node.children[0];
        const varName = nameNode.value;
        const valueExpr = node.children[1];
        
        // Verificar que la variable existe
        const symbol = this.symbolTable.lookup(varName);
        if (!symbol) {
            this.errors.push(`Error semántico: Variable '${varName}' no declarada (línea ${nameNode.line})`);
            return 'unknown';
        }
        
        // Evaluar expresión del lado derecho
        const exprType = this.visit(valueExpr);
        
        try {
            // Asignar valor
            this.symbolTable.assign(varName, null, nameNode.line, exprType);
            
            // Verificar compatibilidad de tipos si ya tenía tipo
            if (symbol.dataType && symbol.dataType !== 'unknown' && exprType !== 'unknown' && symbol.dataType !== exprType) {
                this.warnings.push(`Advertencia: Asignación de tipo '${exprType}' a variable '${varName}' de tipo '${symbol.dataType}' (línea ${nameNode.line})`);
            }
            
            return exprType;
        } catch (error) {
            this.errors.push(error.message);
            return 'unknown';
        }
    }
    
    // Statement if
    visitIF_STATEMENT(node) {
        // Verificar condición
        const conditionType = this.visit(node.children[0]);
        if (conditionType !== 'boolean' && conditionType !== 'unknown') {
            this.warnings.push(`Advertencia: Condición del if debería ser booleana, se encontró '${conditionType}' (línea ${node.line})`);
        }
        
        // Entrar a nuevo scope para el then
        this.symbolTable.enterScope('if_then');
        this.visit(node.children[1]);
        this.symbolTable.exitScope();
        
        // Si hay else
        if (node.children.length > 2) {
            this.symbolTable.enterScope('if_else');
            this.visit(node.children[2]);
            this.symbolTable.exitScope();
        }
    }
    
    // Statement while
    visitWHILE_STATEMENT(node) {
        // Verificar condición
        const conditionType = this.visit(node.children[0]);
        if (conditionType !== 'boolean' && conditionType !== 'unknown') {
            this.warnings.push(`Advertencia: Condición del while debería ser booleana, se encontró '${conditionType}' (línea ${node.line})`);
        }
        
        // Entrar a nuevo scope
        this.symbolTable.enterScope('while_body');
        this.visit(node.children[1]);
        this.symbolTable.exitScope();
    }
    
    // Declaración de función
    visitFUNCTION_DECLARATION(node) {
        const nameNode = node.children[0];
        const funcName = nameNode.value;
        const paramsNode = node.children[1];
        const bodyNode = node.children[2];
        
        try {
            // Declarar función en tabla de símbolos
            this.symbolTable.declare(funcName, 'function', nameNode.line);
            
            // Entrar a scope de función
            this.symbolTable.enterScope(`function_${funcName}`);
            this.currentFunction = funcName;
            
            // Declarar parámetros
            paramsNode.children.forEach(param => {
                try {
                    this.symbolTable.declare(param.value, 'parameter', param.line);
                } catch (error) {
                    this.errors.push(error.message);
                }
            });
            
            // Analizar cuerpo
            this.visit(bodyNode);
            
            // Salir del scope
            this.symbolTable.exitScope();
            this.currentFunction = null;
        } catch (error) {
            this.errors.push(error.message);
        }
    }
    
    // Statement return
    visitRETURN_STATEMENT(node) {
        if (!this.currentFunction) {
            this.errors.push(`Error semántico: Return fuera de función (línea ${node.line})`);
            return;
        }
        
        // Si tiene valor de retorno
        if (node.children.length > 0) {
            return this.visit(node.children[0]);
        }
        
        return 'void';
    }
    
    // Bloque
    visitBLOCK(node) {
        this.symbolTable.enterScope();
        node.children.forEach(child => this.visit(child));
        this.symbolTable.exitScope();
    }
    
    // Llamada a función
    visitFUNCTION_CALL(node) {
        const funcName = node.value;
        const argsNode = node.children[0];
        
        // Verificar que la función existe
        const symbol = this.symbolTable.lookup(funcName);
        if (!symbol) {
            this.errors.push(`Error semántico: Función '${funcName}' no declarada (línea ${node.line})`);
            return 'unknown';
        }
        
        if (symbol.type !== 'function') {
            this.errors.push(`Error semántico: '${funcName}' no es una función (línea ${node.line})`);
            return 'unknown';
        }
        
        // Evaluar argumentos
        argsNode.children.forEach(arg => this.visit(arg));
        
        return 'unknown'; // Tipo de retorno desconocido por simplicidad
    }
    
    // Operación binaria
    visitBINARY_OP(node) {
        const operator = node.value;
        const leftType = this.visit(node.children[0]);
        const rightType = this.visit(node.children[1]);
        
        // Operadores aritméticos
        if (['+', '-', '*', '/'].includes(operator)) {
            if (leftType === 'string' || rightType === 'string') {
                if (operator === '+') {
                    return 'string'; // Concatenación
                } else {
                    this.errors.push(`Error semántico: Operador '${operator}' no válido para strings (línea ${node.line})`);
                    return 'unknown';
                }
            }
            
            if ((leftType === 'number' || leftType === 'unknown') && 
                (rightType === 'number' || rightType === 'unknown')) {
                return 'number';
            }
            
            this.errors.push(`Error semántico: Tipos incompatibles para operador '${operator}': ${leftType} y ${rightType} (línea ${node.line})`);
            return 'unknown';
        }
        
        // Operadores de comparación
        if (['==', '!=', '<', '>', '<=', '>='].includes(operator)) {
            return 'boolean';
        }
        
        // Operadores lógicos
        if (['&&', '||'].includes(operator)) {
            if (leftType !== 'boolean' && leftType !== 'unknown') {
                this.warnings.push(`Advertencia: Operando izquierdo de '${operator}' debería ser booleano (línea ${node.line})`);
            }
            if (rightType !== 'boolean' && rightType !== 'unknown') {
                this.warnings.push(`Advertencia: Operando derecho de '${operator}' debería ser booleano (línea ${node.line})`);
            }
            return 'boolean';
        }
        
        return 'unknown';
    }
    
    // Operación unaria
    visitUNARY_OP(node) {
        const operator = node.value;
        const operandType = this.visit(node.children[0]);
        
        if (operator === '-') {
            if (operandType === 'number' || operandType === 'unknown') {
                return 'number';
            } else {
                this.errors.push(`Error semántico: Operador unario '-' no válido para tipo '${operandType}' (línea ${node.line})`);
                return 'unknown';
            }
        }
        
        if (operator === '!') {
            if (operandType !== 'boolean' && operandType !== 'unknown') {
                this.warnings.push(`Advertencia: Operador '!' debería aplicarse a booleano (línea ${node.line})`);
            }
            return 'boolean';
        }
        
        return 'unknown';
    }
    
    // Identificador
    visitIDENTIFIER(node) {
        const varName = node.value;
        const symbol = this.symbolTable.lookup(varName);
        
        if (!symbol) {
            this.errors.push(`Error semántico: Variable '${varName}' no declarada (línea ${node.line})`);
            return 'unknown';
        }
        
        if (!symbol.initialized && symbol.type === 'variable') {
            this.warnings.push(`Advertencia: Variable '${varName}' usada antes de ser inicializada (línea ${node.line})`);
        }
        
        return symbol.dataType || 'unknown';
    }
    
    // Literales
    visitNUMBER(node) {
        return 'number';
    }
    
    visitSTRING(node) {
        return 'string';
    }
    
    visitBOOLEAN(node) {
        return 'boolean';
    }
    
    // Verificar variables no utilizadas
    checkUnusedVariables() {
        const unused = this.symbolTable.getUnusedVariables();
        unused.forEach(symbol => {
            this.warnings.push(`Advertencia: Variable '${symbol.name}' declarada pero no utilizada (línea ${symbol.line})`);
        });
    }
    
    // Verificar variables no inicializadas
    checkUninitializedVariables() {
        const uninitialized = this.symbolTable.getUninitializedVariables();
        uninitialized.forEach(symbol => {
            if (symbol.used) {
                this.warnings.push(`Advertencia: Variable '${symbol.name}' usada sin inicializar (línea ${symbol.line})`);
            }
        });
    }
    
    // Imprimir resultados del análisis
    print() {
        console.log('\n=== ANÁLISIS SEMÁNTICO ===');
        
        if (this.errors.length === 0) {
            console.log('✅ Análisis semántico completado sin errores');
        } else {
            console.log('❌ Errores encontrados:');
            this.errors.forEach((error, index) => {
                console.log(`   ${index + 1}. ${error}`);
            });
        }
        
        if (this.warnings.length > 0) {
            console.log('\n⚠️  Advertencias:');
            this.warnings.forEach((warning, index) => {
                console.log(`   ${index + 1}. ${warning}`);
            });
        }
        
        console.log('==========================\n');
    }
}

module.exports = { SemanticAnalyzer };
