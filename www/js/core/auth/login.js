import { NativeStorageService } from '../services/native-storage.service';
const storage = new NativeStorageService();
export async function checkUserSession() {
    const token = await storage.get('auth_token');
    const statusElement = document.getElementById('auth-status');
    if (token) {
        if (statusElement)
            statusElement.innerText = 'Sesión iniciada (Token encontrado)';
        console.log('Usuario autenticado');
    }
    else {
        if (statusElement)
            statusElement.innerText = 'Sin sesión activa';
        console.log('Sesión limpia');
    }
}
export async function login(user, pass) {
    console.log('Intentando login...', { user });
    // Simulación de validación
    if (user === 'admin' && pass === '1234') {
        const fakeToken = 'abc-' + Date.now();
        await storage.set('auth_token', fakeToken);
        alert('¡Login exitoso!');
        await checkUserSession();
    }
    else {
        alert('Credenciales incorrectas (Usa admin / 1234)');
    }
}
export async function logout() {
    await storage.remove('auth_token');
    alert('Sesión cerrada');
    await checkUserSession();
}
//# sourceMappingURL=login.js.map