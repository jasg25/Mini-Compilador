/**
 * Analizador Sintáctico - Construye AST a partir de tokens
 */

// Nodos del AST
class ASTNode {
    constructor(type, value = null) {
        this.type = type;
        this.value = value;
        this.children = [];
        this.line = null;
    }
    
    addChild(child) {
        this.children.push(child);
        return this;
    }
}

class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.position = 0;
        this.currentToken = this.tokens[0];
    }
    
    // Obtener token actual
    getCurrentToken() {
        return this.currentToken;
    }
    
    // Avanzar al siguiente token
    advance() {
        this.position++;
        if (this.position < this.tokens.length) {
            this.currentToken = this.tokens[this.position];
        }
    }
    
    // Verificar si el token actual es del tipo esperado
    match(tokenType) {
        return this.currentToken && this.currentToken.type === tokenType;
    }
    
    // Consumir token esperado
    consume(tokenType, errorMessage = null) {
        if (!this.match(tokenType)) {
            const error = errorMessage || `Error sintáctico: Se esperaba ${tokenType} pero se encontró ${this.currentToken ? this.currentToken.type : 'EOF'}`;
            throw new Error(`${error} (línea ${this.currentToken ? this.currentToken.line : 'EOF'})`);
        }
        
        const token = this.currentToken;
        this.advance();
        return token;
    }
    
    // Programa principal
    parse() {
        const program = new ASTNode('PROGRAM');
        
        while (!this.match('EOF')) {
            const statement = this.parseStatement();
            if (statement) {
                program.addChild(statement);
            }
        }
        
        return program;
    }
    
    // Declaraciones y statements
    parseStatement() {
        if (this.match('VAR')) {
            return this.parseVarDeclaration();
        } else if (this.match('IF')) {
            return this.parseIfStatement();
        } else if (this.match('WHILE')) {
            return this.parseWhileStatement();
        } else if (this.match('FUNCTION')) {
            return this.parseFunctionDeclaration();
        } else if (this.match('RETURN')) {
            return this.parseReturnStatement();
        } else if (this.match('LBRACE')) {
            return this.parseBlock();
        } else if (this.match('IDENTIFIER')) {
            return this.parseAssignmentOrExpression();
        } else {
            // Statement de expresión
            const expr = this.parseExpression();
            this.consume('SEMICOLON');
            return expr;
        }
    }
    
    // Declaración de variable
    parseVarDeclaration() {
        const node = new ASTNode('VAR_DECLARATION');
        node.line = this.currentToken.line;
        
        this.consume('VAR');
        
        const identifier = this.consume('IDENTIFIER');
        const idNode = new ASTNode('IDENTIFIER', identifier.value);
        idNode.line = identifier.line;
        node.addChild(idNode);
        
        // Inicialización opcional
        if (this.match('ASSIGN')) {
            this.advance();
            const expr = this.parseExpression();
            node.addChild(expr);
        }
        
        this.consume('SEMICOLON');
        return node;
    }
    
    // Statement if
    parseIfStatement() {
        const node = new ASTNode('IF_STATEMENT');
        node.line = this.currentToken.line;
        
        this.consume('IF');
        this.consume('LPAREN');
        
        const condition = this.parseExpression();
        node.addChild(condition);
        
        this.consume('RPAREN');
        
        const thenStmt = this.parseStatement();
        node.addChild(thenStmt);
        
        // Else opcional
        if (this.match('ELSE')) {
            this.advance();
            const elseStmt = this.parseStatement();
            node.addChild(elseStmt);
        }
        
        return node;
    }
    
    // Statement while
    parseWhileStatement() {
        const node = new ASTNode('WHILE_STATEMENT');
        node.line = this.currentToken.line;
        
        this.consume('WHILE');
        this.consume('LPAREN');
        
        const condition = this.parseExpression();
        node.addChild(condition);
        
        this.consume('RPAREN');
        
        const body = this.parseStatement();
        node.addChild(body);
        
        return node;
    }
    
    // Declaración de función
    parseFunctionDeclaration() {
        const node = new ASTNode('FUNCTION_DECLARATION');
        node.line = this.currentToken.line;
        
        this.consume('FUNCTION');
        
        const identifier = this.consume('IDENTIFIER');
        const idNode = new ASTNode('IDENTIFIER', identifier.value);
        idNode.line = identifier.line;
        node.addChild(idNode);
        
        this.consume('LPAREN');
        
        // Parámetros
        const params = new ASTNode('PARAMETERS');
        if (!this.match('RPAREN')) {
            do {
                const param = this.consume('IDENTIFIER');
                const paramNode = new ASTNode('IDENTIFIER', param.value);
                paramNode.line = param.line;
                params.addChild(paramNode);
                
                if (this.match('COMMA')) {
                    this.advance();
                } else {
                    break;
                }
            } while (true);
        }
        node.addChild(params);
        
        this.consume('RPAREN');
        
        // Cuerpo de la función
        const body = this.parseBlock();
        node.addChild(body);
        
        return node;
    }
    
    // Statement return
    parseReturnStatement() {
        const node = new ASTNode('RETURN_STATEMENT');
        node.line = this.currentToken.line;
        
        this.consume('RETURN');
        
        if (!this.match('SEMICOLON')) {
            const expr = this.parseExpression();
            node.addChild(expr);
        }
        
        this.consume('SEMICOLON');
        return node;
    }
    
    // Bloque de código
    parseBlock() {
        const node = new ASTNode('BLOCK');
        node.line = this.currentToken.line;
        
        this.consume('LBRACE');
        
        while (!this.match('RBRACE') && !this.match('EOF')) {
            const stmt = this.parseStatement();
            if (stmt) {
                node.addChild(stmt);
            }
        }
        
        this.consume('RBRACE');
        return node;
    }
    
    // Asignación o expresión
    parseAssignmentOrExpression() {
        const identifier = this.consume('IDENTIFIER');
        
        if (this.match('ASSIGN')) {
            // Es una asignación
            const node = new ASTNode('ASSIGNMENT');
            node.line = identifier.line;
            
            const idNode = new ASTNode('IDENTIFIER', identifier.value);
            idNode.line = identifier.line;
            node.addChild(idNode);
            
            this.advance(); // consumir =
            
            const expr = this.parseExpression();
            node.addChild(expr);
            
            this.consume('SEMICOLON');
            return node;
        } else {
            // Es una expresión que empieza con identificador
            // Retroceder para re-parsear como expresión
            this.position--;
            this.currentToken = this.tokens[this.position];
            
            const expr = this.parseExpression();
            this.consume('SEMICOLON');
            return expr;
        }
    }
    
    // Expresiones - precedencia de operadores
    parseExpression() {
        return this.parseLogicalOr();
    }
    
    // OR lógico
    parseLogicalOr() {
        let node = this.parseLogicalAnd();
        
        while (this.match('OR')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseLogicalAnd();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // AND lógico
    parseLogicalAnd() {
        let node = this.parseEquality();
        
        while (this.match('AND')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseEquality();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // Igualdad
    parseEquality() {
        let node = this.parseRelational();
        
        while (this.match('EQUAL') || this.match('NOT_EQUAL')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseRelational();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // Operadores relacionales
    parseRelational() {
        let node = this.parseAdditive();
        
        while (this.match('LESS_THAN') || this.match('GREATER_THAN') || 
               this.match('LESS_EQUAL') || this.match('GREATER_EQUAL')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseAdditive();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // Suma y resta
    parseAdditive() {
        let node = this.parseMultiplicative();
        
        while (this.match('PLUS') || this.match('MINUS')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseMultiplicative();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // Multiplicación y división
    parseMultiplicative() {
        let node = this.parseUnary();
        
        while (this.match('MULTIPLY') || this.match('DIVIDE')) {
            const operator = this.currentToken;
            this.advance();
            
            const right = this.parseUnary();
            const binOp = new ASTNode('BINARY_OP', operator.value);
            binOp.line = operator.line;
            binOp.addChild(node);
            binOp.addChild(right);
            node = binOp;
        }
        
        return node;
    }
    
    // Operadores unarios
    parseUnary() {
        if (this.match('NOT') || this.match('MINUS')) {
            const operator = this.currentToken;
            this.advance();
            
            const operand = this.parseUnary();
            const unaryOp = new ASTNode('UNARY_OP', operator.value);
            unaryOp.line = operator.line;
            unaryOp.addChild(operand);
            return unaryOp;
        }
        
        return this.parsePrimary();
    }
    
    // Expresiones primarias
    parsePrimary() {
        if (this.match('NUMBER')) {
            const token = this.currentToken;
            this.advance();
            const node = new ASTNode('NUMBER', token.value);
            node.line = token.line;
            return node;
        }
        
        if (this.match('STRING')) {
            const token = this.currentToken;
            this.advance();
            const node = new ASTNode('STRING', token.value);
            node.line = token.line;
            return node;
        }
        
        if (this.match('BOOLEAN')) {
            const token = this.currentToken;
            this.advance();
            const node = new ASTNode('BOOLEAN', token.value);
            node.line = token.line;
            return node;
        }
        
        if (this.match('IDENTIFIER')) {
            const token = this.currentToken;
            this.advance();
            
            // Llamada a función
            if (this.match('LPAREN')) {
                this.advance();
                
                const funcCall = new ASTNode('FUNCTION_CALL', token.value);
                funcCall.line = token.line;
                
                // Argumentos
                const args = new ASTNode('ARGUMENTS');
                if (!this.match('RPAREN')) {
                    do {
                        const arg = this.parseExpression();
                        args.addChild(arg);
                        
                        if (this.match('COMMA')) {
                            this.advance();
                        } else {
                            break;
                        }
                    } while (true);
                }
                funcCall.addChild(args);
                
                this.consume('RPAREN');
                return funcCall;
            } else {
                // Variable
                const node = new ASTNode('IDENTIFIER', token.value);
                node.line = token.line;
                return node;
            }
        }
        
        if (this.match('LPAREN')) {
            this.advance();
            const expr = this.parseExpression();
            this.consume('RPAREN');
            return expr;
        }
        
        throw new Error(`Error sintáctico: Token inesperado ${this.currentToken ? this.currentToken.type : 'EOF'} (línea ${this.currentToken ? this.currentToken.line : 'EOF'})`);
    }
    
    // Imprimir AST
    printAST(node = null, indent = 0) {
        if (!node && indent === 0) {
            console.log('\n=== ÁRBOL DE SINTAXIS ABSTRACTA ===');
            node = this.ast;
        }
        
        if (!node) return;
        
        const spaces = '  '.repeat(indent);
        const nodeInfo = node.value !== null ? `${node.type}: ${node.value}` : node.type;
        console.log(`${spaces}${nodeInfo}`);
        
        node.children.forEach(child => {
            this.printAST(child, indent + 1);
        });
        
        if (indent === 0) {
            console.log('===================================\n');
        }
    }
}

module.exports = { Parser, ASTNode };
