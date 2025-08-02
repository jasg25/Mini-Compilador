/**
 * Analizador Léxico - Convierte código fuente en tokens
 */

class Token {
    constructor(type, value, line, column) {
        this.type = type;
        this.value = value;
        this.line = line;
        this.column = column;
    }
}

class Lexer {
    constructor(input) {
        this.input = input;
        this.position = 0;
        this.line = 1;
        this.column = 1;
        this.tokens = [];
        
        // Palabras clave
        this.keywords = {
            'var': 'VAR',
            'if': 'IF',
            'else': 'ELSE',
            'while': 'WHILE',
            'function': 'FUNCTION',
            'return': 'RETURN',
            'true': 'BOOLEAN',
            'false': 'BOOLEAN'
        };
        
        // Operadores y símbolos
        this.operators = {
            '+': 'PLUS',
            '-': 'MINUS',
            '*': 'MULTIPLY',
            '/': 'DIVIDE',
            '=': 'ASSIGN',
            '==': 'EQUAL',
            '!=': 'NOT_EQUAL',
            '<': 'LESS_THAN',
            '>': 'GREATER_THAN',
            '<=': 'LESS_EQUAL',
            '>=': 'GREATER_EQUAL',
            '&&': 'AND',
            '||': 'OR',
            '!': 'NOT'
        };
        
        this.delimiters = {
            '(': 'LPAREN',
            ')': 'RPAREN',
            '{': 'LBRACE',
            '}': 'RBRACE',
            ';': 'SEMICOLON',
            ',': 'COMMA'
        };
    }
    
    // Obtener el carácter actual
    currentChar() {
        if (this.position >= this.input.length) {
            return null;
        }
        return this.input[this.position];
    }
    
    // Avanzar al siguiente carácter
    advance() {
        if (this.position < this.input.length && this.input[this.position] === '\n') {
            this.line++;
            this.column = 1;
        } else {
            this.column++;
        }
        this.position++;
    }
    
    // Saltar espacios en blanco
    skipWhitespace() {
        while (this.currentChar() && /\s/.test(this.currentChar())) {
            this.advance();
        }
    }
    
    // Leer número
    readNumber() {
        let number = '';
        let startColumn = this.column;
        
        while (this.currentChar() && /\d/.test(this.currentChar())) {
            number += this.currentChar();
            this.advance();
        }
        
        // Soporte para decimales
        if (this.currentChar() === '.') {
            number += this.currentChar();
            this.advance();
            
            while (this.currentChar() && /\d/.test(this.currentChar())) {
                number += this.currentChar();
                this.advance();
            }
        }
        
        return new Token('NUMBER', parseFloat(number), this.line, startColumn);
    }
    
    // Leer identificador o palabra clave
    readIdentifier() {
        let identifier = '';
        let startColumn = this.column;
        
        while (this.currentChar() && /[a-zA-Z_][a-zA-Z0-9_]*/.test(this.currentChar())) {
            identifier += this.currentChar();
            this.advance();
        }
        
        // Verificar si es palabra clave
        const tokenType = this.keywords[identifier] || 'IDENTIFIER';
        const value = tokenType === 'BOOLEAN' ? identifier === 'true' : identifier;
        
        return new Token(tokenType, value, this.line, startColumn);
    }
    
    // Leer string literal
    readString() {
        let string = '';
        let startColumn = this.column;
        
        this.advance(); // Saltar comilla inicial
        
        while (this.currentChar() && this.currentChar() !== '"') {
            if (this.currentChar() === '\\') {
                this.advance();
                // Escape sequences básicos
                switch (this.currentChar()) {
                    case 'n': string += '\n'; break;
                    case 't': string += '\t'; break;
                    case 'r': string += '\r'; break;
                    case '\\': string += '\\'; break;
                    case '"': string += '"'; break;
                    default: string += this.currentChar();
                }
            } else {
                string += this.currentChar();
            }
            this.advance();
        }
        
        if (this.currentChar() === '"') {
            this.advance(); // Saltar comilla final
        } else {
            throw new Error(`Error léxico: String no cerrado en línea ${this.line}, columna ${startColumn}`);
        }
        
        return new Token('STRING', string, this.line, startColumn);
    }
    
    // Leer operador
    readOperator() {
        let operator = this.currentChar();
        let startColumn = this.column;
        this.advance();
        
        // Operadores de dos caracteres
        if (this.currentChar()) {
            const twoChar = operator + this.currentChar();
            if (this.operators[twoChar]) {
                this.advance();
                return new Token(this.operators[twoChar], twoChar, this.line, startColumn);
            }
        }
        
        // Operador de un carácter
        if (this.operators[operator]) {
            return new Token(this.operators[operator], operator, this.line, startColumn);
        }
        
        throw new Error(`Error léxico: Operador desconocido '${operator}' en línea ${this.line}, columna ${startColumn}`);
    }
    
    // Tokenizar todo el input
    tokenize() {
        this.tokens = [];
        
        while (this.position < this.input.length) {
            this.skipWhitespace();
            
            if (this.position >= this.input.length) {
                break;
            }
            
            const char = this.currentChar();
            
            // Números
            if (/\d/.test(char)) {
                this.tokens.push(this.readNumber());
            }
            // Identificadores y palabras clave
            else if (/[a-zA-Z_]/.test(char)) {
                this.tokens.push(this.readIdentifier());
            }
            // Strings
            else if (char === '"') {
                this.tokens.push(this.readString());
            }
            // Delimitadores
            else if (this.delimiters[char]) {
                const startColumn = this.column;
                this.advance();
                this.tokens.push(new Token(this.delimiters[char], char, this.line, startColumn));
            }
            // Operadores y comentarios
            else if (this.operators[char] || (char === '=' || char === '!' || char === '<' || char === '>' || char === '&' || char === '|')) {
                // Verificar comentarios antes de operadores
                if (char === '/' && this.position + 1 < this.input.length && this.input[this.position + 1] === '/') {
                    // Comentario de línea
                    while (this.currentChar() && this.currentChar() !== '\n') {
                        this.advance();
                    }
                } else {
                    this.tokens.push(this.readOperator());
                }
            }
            // Carácter desconocido
            else {
                throw new Error(`Error léxico: Carácter desconocido '${char}' en línea ${this.line}, columna ${this.column}`);
            }
        }
        
        // Token EOF
        this.tokens.push(new Token('EOF', null, this.line, this.column));
        return this.tokens;
    }
    
    // Obtener todos los tokens
    getTokens() {
        return this.tokens;
    }
    
    // Imprimir tokens (para debugging)
    printTokens() {
        console.log('\n=== ANÁLISIS LÉXICO ===');
        console.log('Tokens generados:');
        this.tokens.forEach((token, index) => {
            if (token.type !== 'EOF') {
                console.log(`${index + 1}. ${token.type}: ${token.value} (Línea: ${token.line}, Columna: ${token.column})`);
            }
        });
        console.log('========================\n');
    }
}

module.exports = { Lexer, Token };
