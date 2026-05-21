@echo off
echo ==========================================
echo   Compilando y Ejecutando App Hibrida
echo ==========================================
echo.

echo [1/3] Compilando codigo TypeScript...
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ERROR: No se pudo compilar. Asegurate de tener Node.js instalado.
    pause
    exit /b %errorlevel%
)

echo.
echo [2/3] Sincronizando con Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo.
    echo ERROR: No se pudo sincronizar con Capacitor.
    pause
    exit /b %errorlevel%
)

echo.
echo [3/3] Enviando al celular...
call npx cap run android
if %errorlevel% neq 0 (
    echo.
    echo ERROR: No se pudo enviar al celular. Revisa que este conectado y con Depuracion USB.
)

echo.
echo Proceso terminado.
pause
