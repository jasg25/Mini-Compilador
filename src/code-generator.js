/**
 * Generador de Código Intermedio - Genera código de tres direcciones
 */

class ThreeAddressCode {
    constructor(operation, arg1 = null, arg2 = null, result = null) {
        this.operation = operation;  // Operación (ADD, SUB, MUL, DIV, ASSIGN, GOTO, etc.)
        this.arg1 = arg1;           // Primer argumento
        this.arg2 = arg2;           // Segundo argumento (opcional)
        this.result = result;       // Resultado
        this.label = null;          // Etiqueta opcional
    }
    
    toString() {
        if (this.label) {
            return `${this.label}:`;
        }
        
        switch (this.operation) {
            case 'ASSIGN':
                return `${this.result} = ${this.arg1}`;
            case 'ADD':
            case 'SUB':
            case 'MUL':
            case 'DIV':
            case 'EQ':
            case 'NE':
            case 'LT':
            case 'GT':
            case 'LE':
            case 'GE':
            case 'AND':
            case 'OR':
                const op = this.getOperatorSymbol();
                return `${this.result} = ${this.arg1} ${op} ${this.arg2}`;
            case 'NEG':
            case 'NOT':
                const unaryOp = this.operation === 'NEG' ? '-' : '!';
                return `${this.result} = ${unaryOp}${this.arg1}`;
            case 'GOTO':
                return `GOTO ${this.arg1}`;
            case 'IF_FALSE':
                return `IF_FALSE ${this.arg1} GOTO ${this.arg2}`;
            case 'IF_TRUE':
                return `IF_TRUE ${this.arg1} GOTO ${this.arg2}`;
            case 'CALL':
                if (this.result) {
                    return `${this.result} = CALL ${this.arg1}, ${this.arg2 || 0}`;
                } else {
                    return `CALL ${this.arg1}, ${this.arg2 || 0}`;
                }
            case 'PARAM':
                return `PARAM ${this.arg1}`;
            case 'RETURN':
                return this.arg1 ? `RETURN ${this.arg1}` : 'RETURN';
            case 'LABEL':
                return `${this.arg1}:`;
            default:
                return `${this.operation} ${this.arg1} ${this.arg2} ${this.result}`;
        }
    }
    
    getOperatorSymbol() {
        const ops = {
            'ADD': '+', 'SUB': '-', 'MUL': '*', 'DIV': '/',
            'EQ': '==', 'NE': '!=', 'LT': '<', 'GT': '>',
            'LE': '<=', 'GE': '>=', 'AND': '&&', 'OR': '||'
        };
        return ops[this.operation] || this.operation;
    }
}

class CodeGenerator {
    constructor(symbolTable) {
        this.symbolTable = symbolTable;
        this.code = [];
        this.labelCounter = 0;
        this.currentFunction = null;
    }
    
    // Generar código para todo el AST
    generate(ast) {
        this.code = [];
        this.labelCounter = 0;
        
        this.visit(ast);
        
        return this.code;
    }
    
    // Generar nueva etiqueta
    newLabel() {
        return `L${this.labelCounter++}`;
    }
    
    // Generar nueva variable temporal
    newTemp() {
        return this.symbolTable.generateTemp();
    }
    
    // Emitir instrucción
    emit(operation, arg1 = null, arg2 = null, result = null) {
        const instruction = new ThreeAddressCode(operation, arg1, arg2, result);
        this.code.push(instruction);
        return instruction;
    }
    
    // Emitir etiqueta
    emitLabel(label) {
        const instruction = new ThreeAddressCode('LABEL', label);
        instruction.label = label;
        this.code.push(instruction);
        return instruction;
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
            return null;
        }
    }
    
    // Programa principal
    visitPROGRAM(node) {
        node.children.forEach(child => this.visit(child));
    }
    
    // Declaración de variable
    visitVAR_DECLARATION(node) {
        const varName = node.children[0].value;
        
        // Si tiene inicialización
        if (node.children.length > 1) {
            const initValue = this.visit(node.children[1]);
            this.emit('ASSIGN', initValue, null, varName);
        }
    }
    
    // Asignación
    visitASSIGNMENT(node) {
        const varName = node.children[0].value;
        const value = this.visit(node.children[1]);
        
        this.emit('ASSIGN', value, null, varName);
        return varName;
    }
    
    // Statement if
    visitIF_STATEMENT(node) {
        const condition = this.visit(node.children[0]);
        const labelFalse = this.newLabel();
        const labelEnd = this.newLabel();
        
        // Si la condición es falsa, saltar
        this.emit('IF_FALSE', condition, labelFalse);
        
        // Código del then
        this.visit(node.children[1]);
        
        // Si hay else
        if (node.children.length > 2) {
            this.emit('GOTO', labelEnd);
            this.emitLabel(labelFalse);
            this.visit(node.children[2]);
            this.emitLabel(labelEnd);
        } else {
            this.emitLabel(labelFalse);
        }
    }
    
    // Statement while
    visitWHILE_STATEMENT(node) {
        const labelStart = this.newLabel();
        const labelEnd = this.newLabel();
        
        // Etiqueta de inicio del bucle
        this.emitLabel(labelStart);
        
        // Evaluar condición
        const condition = this.visit(node.children[0]);
        
        // Si es falsa, salir del bucle
        this.emit('IF_FALSE', condition, labelEnd);
        
        // Cuerpo del bucle
        this.visit(node.children[1]);
        
        // Volver al inicio
        this.emit('GOTO', labelStart);
        
        // Etiqueta de salida
        this.emitLabel(labelEnd);
    }
    
    // Declaración de función
    visitFUNCTION_DECLARATION(node) {
        const funcName = node.children[0].value;
        const params = node.children[1];
        const body = node.children[2];
        
        // Etiqueta de inicio de función
        this.emitLabel(`func_${funcName}`);
        
        this.currentFunction = funcName;
        
        // Procesar cuerpo
        this.visit(body);
        
        // Return implícito si no hay return explícito
        this.emit('RETURN');
        
        this.currentFunction = null;
    }
    
    // Statement return
    visitRETURN_STATEMENT(node) {
        if (node.children.length > 0) {
            const value = this.visit(node.children[0]);
            this.emit('RETURN', value);
        } else {
            this.emit('RETURN');
        }
    }
    
    // Bloque
    visitBLOCK(node) {
        node.children.forEach(child => this.visit(child));
    }
    
    // Llamada a función
    visitFUNCTION_CALL(node) {
        const funcName = node.value;
        const args = node.children[0];
        
        // Generar código para argumentos
        const argTemps = [];
        args.children.forEach(arg => {
            const argValue = this.visit(arg);
            argTemps.push(argValue);
            this.emit('PARAM', argValue);
        });
        
        // Llamada a función
        const result = this.newTemp();
        this.emit('CALL', `func_${funcName}`, argTemps.length, result);
        
        return result;
    }
    
    // Operación binaria
    visitBINARY_OP(node) {
        const operator = node.value;
        
        // Para operadores lógicos con cortocircuito
        if (operator === '&&') {
            return this.generateLogicalAnd(node);
        } else if (operator === '||') {
            return this.generateLogicalOr(node);
        }
        
        const left = this.visit(node.children[0]);
        const right = this.visit(node.children[1]);
        const result = this.newTemp();
        
        const operation = this.getOperationCode(operator);
        this.emit(operation, left, right, result);
        
        return result;
    }
    
    // AND lógico con cortocircuito
    generateLogicalAnd(node) {
        const left = this.visit(node.children[0]);
        const result = this.newTemp();
        const labelFalse = this.newLabel();
        const labelEnd = this.newLabel();
        
        // Si left es falso, result = false
        this.emit('IF_FALSE', left, labelFalse);
        
        // Evaluar lado derecho
        const right = this.visit(node.children[1]);
        this.emit('ASSIGN', right, null, result);
        this.emit('GOTO', labelEnd);
        
        // Caso falso
        this.emitLabel(labelFalse);
        this.emit('ASSIGN', 'false', null, result);
        
        this.emitLabel(labelEnd);
        return result;
    }
    
    // OR lógico con cortocircuito
    generateLogicalOr(node) {
        const left = this.visit(node.children[0]);
        const result = this.newTemp();
        const labelTrue = this.newLabel();
        const labelEnd = this.newLabel();
        
        // Si left es verdadero, result = true
        this.emit('IF_TRUE', left, labelTrue);
        
        // Evaluar lado derecho
        const right = this.visit(node.children[1]);
        this.emit('ASSIGN', right, null, result);
        this.emit('GOTO', labelEnd);
        
        // Caso verdadero
        this.emitLabel(labelTrue);
        this.emit('ASSIGN', 'true', null, result);
        
        this.emitLabel(labelEnd);
        return result;
    }
    
    // Operación unaria
    visitUNARY_OP(node) {
        const operator = node.value;
        const operand = this.visit(node.children[0]);
        const result = this.newTemp();
        
        const operation = operator === '-' ? 'NEG' : 'NOT';
        this.emit(operation, operand, null, result);
        
        return result;
    }
    
    // Identificador
    visitIDENTIFIER(node) {
        return node.value;
    }
    
    // Literales
    visitNUMBER(node) {
        return node.value.toString();
    }
    
    visitSTRING(node) {
        return `"${node.value}"`;
    }
    
    visitBOOLEAN(node) {
        return node.value.toString();
    }
    
    // Convertir operador a código de operación
    getOperationCode(operator) {
        const ops = {
            '+': 'ADD',
            '-': 'SUB',
            '*': 'MUL',
            '/': 'DIV',
            '==': 'EQ',
            '!=': 'NE',
            '<': 'LT',
            '>': 'GT',
            '<=': 'LE',
            '>=': 'GE',
            '&&': 'AND',
            '||': 'OR'
        };
        return ops[operator] || operator;
    }
    
    // Imprimir código intermedio
    print() {
        console.log('\n=== CÓDIGO INTERMEDIO ===');
        console.log('Código de tres direcciones generado:');
        console.log('─'.repeat(40));
        
        this.code.forEach((instruction, index) => {
            const lineNum = (index + 1).toString().padStart(3, '0');
            console.log(`${lineNum}: ${instruction.toString()}`);
        });
        
        console.log('─'.repeat(40));
        console.log(`Total de instrucciones: ${this.code.length}`);
        console.log('==========================\n');
    }
    
    // Optimizaciones básicas
    optimize() {
        console.log('\n=== OPTIMIZACIÓN ===');
        const originalSize = this.code.length;
        
        // Eliminar GOTO a la siguiente instrucción
        this.removeUnnecessaryGotos();
        
        // Eliminar etiquetas no referenciadas
        this.removeUnreferencedLabels();
        
        const optimizedSize = this.code.length;
        const saved = originalSize - optimizedSize;
        
        console.log(`Instrucciones eliminadas: ${saved}`);
        console.log(`Tamaño original: ${originalSize}`);
        console.log(`Tamaño optimizado: ${optimizedSize}`);
        console.log('====================\n');
    }
    
    removeUnnecessaryGotos() {
        for (let i = 0; i < this.code.length - 1; i++) {
            const current = this.code[i];
            const next = this.code[i + 1];
            
            if (current.operation === 'GOTO' && next.label === current.arg1) {
                this.code.splice(i, 1);
                i--; // Ajustar índice
            }
        }
    }
    
    removeUnreferencedLabels() {
        // Encontrar todas las etiquetas referenciadas
        const referencedLabels = new Set();
        
        this.code.forEach(instruction => {
            if (instruction.operation === 'GOTO') {
                referencedLabels.add(instruction.arg1);
            } else if (instruction.operation === 'IF_FALSE' || instruction.operation === 'IF_TRUE') {
                referencedLabels.add(instruction.arg2);
            } else if (instruction.operation === 'CALL' && instruction.arg1.startsWith('func_')) {
                referencedLabels.add(instruction.arg1);
            }
        });
        
        // Eliminar etiquetas no referenciadas
        this.code = this.code.filter(instruction => {
            if (instruction.operation === 'LABEL') {
                return referencedLabels.has(instruction.arg1);
            }
            return true;
        });
    }
}

module.exports = { CodeGenerator, ThreeAddressCode };
