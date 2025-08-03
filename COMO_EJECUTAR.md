# 🚀 Cómo Ejecutar el Mini Compilador en Windows

## 📋 Métodos de Ejecución

### Método 1: Desde Símbolo del Sistema (CMD) ✅ RECOMENDADO
```cmd
1. Presiona Win + R
2. Escribe: cmd
3. Presiona Enter
4. Navega al directorio del proyecto:
   cd "ruta\al\proyecto\Mini_compilador"
5. Ejecuta:
   compilador.bat
```

### Método 2: Desde PowerShell
```powershell
1. Presiona Win + X y selecciona "Windows PowerShell"
2. Navega al directorio del proyecto:
   cd "ruta\al\proyecto\Mini_compilador"
3. Ejecuta:
   .\compilador.bat
```

### Método 3: Doble Clic (Explorador de Windows)
```
1. Abre el Explorador de Windows
2. Navega a la carpeta del proyecto
3. Haz doble clic en "compilador.bat"
```

## ⚡ Ejecución Rápida

### Opción A: Crear Acceso Directo
1. Click derecho en `compilador.bat`
2. Selecciona "Crear acceso directo"
3. Mueve el acceso directo al Escritorio
4. Doble clic en el acceso directo para ejecutar

### Opción B: Desde el Menú Inicio
1. Presiona Win + R
2. Escribe la ruta completa:
   ```
   "C:\Users\elRJ_\OneDrive - UTESA\Documents\PROYECTOS\Mini_compilador\compilador.bat"
   ```
3. Presiona Enter

## 🛠️ Solución de Problemas

### Error: "No se reconoce como comando"
**Causa**: Estás en PowerShell y no usaste `.\`
**Solución**: Usa `.\compilador.bat` en lugar de `compilador.bat`

### Error: "Node.js no está instalado"
**Causa**: Node.js no está instalado o no está en el PATH
**Solución**: 
1. Descarga Node.js desde: https://nodejs.org/
2. Instálalo con las opciones por defecto
3. Reinicia la terminal
4. Vuelve a ejecutar el script

### El script se cierra inmediatamente
**Causa**: Error en la ejecución o falta de permisos
**Solución**: 
1. Ejecuta desde CMD (no PowerShell)
2. Verifica que estés en el directorio correcto
3. Verifica que tengas permisos de ejecución

### Error: "package.json no encontrado"
**Causa**: Estás ejecutando el script desde un directorio incorrecto
**Solución**: 
1. Navega al directorio correcto:
   ```cmd
   cd "C:\Users\elRJ_\OneDrive - UTESA\Documents\PROYECTOS\Mini_compilador"
   ```
2. Vuelve a ejecutar el script

## 📱 Interfaz del Programa

Una vez que el script se ejecute correctamente, verás:

```
========================================
   MINI COMPILADOR EN JAVASCRIPT
========================================
Proyecto desarrollado para UTESA

✓ Node.js encontrado
✓ npm encontrado
✓ package.json encontrado
✓ Dependencias ya instaladas

========================================
         MENU PRINCIPAL
========================================

Selecciona una opcion:

[1] Ejecutar ejemplos predefinidos
[2] Ejecutar pruebas unitarias
[3] Compilar archivo especifico
[4] Ejecutar ejemplo 1 (Programa basico)
[5] Ejecutar ejemplo 2 (Funcion factorial)
[6] Ejecutar ejemplo 3 (Bucle while)
[7] Ver documentacion tecnica
[8] Salir

Ingresa tu opcion (1-8):
```

## 🎯 Uso Recomendado

1. **Primera vez**: Ejecuta opción [2] para verificar que todo funciona
2. **Demostración**: Ejecuta opción [1] para ver todos los ejemplos
3. **Pruebas específicas**: Usa opciones [4], [5], [6] para ejemplos individuales
4. **Archivo propio**: Usa opción [3] para compilar tu código

## 📞 Si Nada Funciona

1. Verifica que tengas Node.js instalado:
   ```cmd
   node --version
   npm --version
   ```

2. Clona/descarga el proyecto nuevamente

3. Abre CMD como Administrador:
   - Presiona Win + X
   - Selecciona "Símbolo del sistema (administrador)"
   - Navega al proyecto y ejecuta el script

4. Como último recurso, ejecuta manualmente:
   ```cmd
   cd "ruta\al\proyecto"
   npm install
   npm start
   ```
