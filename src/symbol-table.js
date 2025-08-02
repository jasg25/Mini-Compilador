/**
 * Tabla de Símbolos - Gestiona variables, funciones y sus tipos
 */

class Symbol {
    constructor(name, type, value = null, line = null, scope = 'global') {
        this.name = name;
        this.type = type; // 'variable', 'function', 'parameter'
        this.dataType = null; // 'number', 'string', 'boolean'
        this.value = value;
        this.line = line;
        this.scope = scope;
        this.initialized = false;
        this.used = false;
    }
}

class SymbolTable {
    constructor() {
        this.symbols = new Map();
        this.scopes = ['global'];
        this.currentScope = 'global';
        this.scopeLevel = 0;
        this.tempCounter = 0;
    }
    
    // Entrar a un nuevo scope
    enterScope(scopeName = null) {
        this.scopeLevel++;
        const newScope = scopeName || `scope_${this.scopeLevel}`;
        this.scopes.push(newScope);
        this.currentScope = newScope;
    }
    
    // Salir del scope actual
    exitScope() {
        if (this.scopeLevel > 0) {
            this.scopes.pop();
            this.scopeLevel--;
            this.currentScope = this.scopes[this.scopes.length - 1];
        }
    }
    
    // Crear clave única para símbolo
    createKey(name, scope = null) {
        const targetScope = scope || this.currentScope;
        return `${name}@${targetScope}`;
    }
    
    // Declarar símbolo
    declare(name, type, line = null, dataType = null) {
        const key = this.createKey(name);
        
        if (this.symbols.has(key)) {
            throw new Error(`Error semántico: Variable '${name}' ya declarada en el scope actual (línea ${line})`);
        }
        
        const symbol = new Symbol(name, type, null, line, this.currentScope);
        symbol.dataType = dataType;
        this.symbols.set(key, symbol);
        
        return symbol;
    }
    
    // Buscar símbolo en scopes (desde actual hacia global)
    lookup(name) {
        // Buscar desde scope actual hacia scopes superiores
        for (let i = this.scopes.length - 1; i >= 0; i--) {
            const key = this.createKey(name, this.scopes[i]);
            if (this.symbols.has(key)) {
                const symbol = this.symbols.get(key);
                symbol.used = true;
                return symbol;
            }
        }
        return null;
    }
    
    // Verificar si existe en scope actual
    existsInCurrentScope(name) {
        const key = this.createKey(name);
        return this.symbols.has(key);
    }
    
    // Asignar valor a símbolo
    assign(name, value, line = null, dataType = null) {
        const symbol = this.lookup(name);
        
        if (!symbol) {
            throw new Error(`Error semántico: Variable '${name}' no declarada (línea ${line})`);
        }
        
        symbol.value = value;
        symbol.initialized = true;
        
        if (dataType && !symbol.dataType) {
            symbol.dataType = dataType;
        }
        
        return symbol;
    }
    
    // Generar variable temporal
    generateTemp() {
        const tempName = `t${this.tempCounter++}`;
        const symbol = new Symbol(tempName, 'temp', null, null, this.currentScope);
        symbol.dataType = 'unknown';
        symbol.initialized = true;
        
        const key = this.createKey(tempName);
        this.symbols.set(key, symbol);
        
        return tempName;
    }
    
    // Obtener todos los símbolos
    getAllSymbols() {
        return Array.from(this.symbols.values());
    }
    
    // Obtener símbolos por scope
    getSymbolsByScope(scope) {
        return Array.from(this.symbols.values()).filter(symbol => symbol.scope === scope);
    }
    
    // Verificar variables no utilizadas
    getUnusedVariables() {
        return Array.from(this.symbols.values()).filter(
            symbol => symbol.type === 'variable' && !symbol.used && symbol.scope !== 'global'
        );
    }
    
    // Verificar variables no inicializadas
    getUninitializedVariables() {
        return Array.from(this.symbols.values()).filter(
            symbol => symbol.type === 'variable' && !symbol.initialized
        );
    }
    
    // Imprimir tabla de símbolos
    print() {
        console.log('\n=== TABLA DE SÍMBOLOS ===');
        
        const groupedByScope = {};
        this.symbols.forEach(symbol => {
            if (!groupedByScope[symbol.scope]) {
                groupedByScope[symbol.scope] = [];
            }
            groupedByScope[symbol.scope].push(symbol);
        });
        
        Object.keys(groupedByScope).forEach(scope => {
            console.log(`\nScope: ${scope}`);
            console.log('─'.repeat(60));
            console.log('Nombre\t\tTipo\t\tTipo Dato\tValor\t\tLínea\tInit\tUsado');
            console.log('─'.repeat(60));
            
            groupedByScope[scope].forEach(symbol => {
                const name = symbol.name.padEnd(12);
                const type = symbol.type.padEnd(12);
                const dataType = (symbol.dataType || 'unknown').padEnd(12);
                const value = (symbol.value !== null ? symbol.value.toString() : 'null').padEnd(12);
                const line = (symbol.line || '-').toString().padEnd(6);
                const init = symbol.initialized ? 'Sí' : 'No';
                const used = symbol.used ? 'Sí' : 'No';
                
                console.log(`${name}\t${type}\t${dataType}\t${value}\t${line}\t${init}\t${used}`);
            });
        });
        
        // Advertencias
        const unused = this.getUnusedVariables();
        const uninitialized = this.getUninitializedVariables();
        
        if (unused.length > 0) {
            console.log('\n⚠️  Variables declaradas pero no utilizadas:');
            unused.forEach(symbol => {
                console.log(`   - ${symbol.name} (línea ${symbol.line})`);
            });
        }
        
        if (uninitialized.length > 0) {
            console.log('\n⚠️  Variables declaradas pero no inicializadas:');
            uninitialized.forEach(symbol => {
                console.log(`   - ${symbol.name} (línea ${symbol.line})`);
            });
        }
        
        console.log('==========================\n');
    }
    
    // Limpiar tabla
    clear() {
        this.symbols.clear();
        this.scopes = ['global'];
        this.currentScope = 'global';
        this.scopeLevel = 0;
        this.tempCounter = 0;
    }
}

module.exports = { SymbolTable, Symbol };
