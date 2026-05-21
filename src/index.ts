import { Preferences } from '@capacitor/preferences';

// --- Lógica de Almacenamiento ---
async function setToken(token: string) {
    await Preferences.set({ key: 'auth_token', value: token });
}

async function getToken() {
    const { value } = await Preferences.get({ key: 'auth_token' });
    return value;
}

async function removeToken() {
    await Preferences.remove({ key: 'auth_token' });
}

// --- Lógica de UI ---
async function updateUI() {
    const token = await getToken();
    const statusElement = document.getElementById('auth-status');
    if (statusElement) {
        statusElement.innerText = token ? 'Conectado: ' + token : 'No identificado';
        statusElement.style.color = token ? 'green' : 'red';
    }
}

window.addEventListener('DOMContentLoaded', async () => {
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const userInput = document.getElementById('username') as HTMLInputElement;
    const passInput = document.getElementById('password') as HTMLInputElement;

    await updateUI();

    loginBtn?.addEventListener('click', async () => {
        const user = userInput.value;
        const pass = passInput.value;

        if (user === 'admin' && pass === '1234') {
            await setToken('TOKEN-SECRETO-' + Math.floor(Math.random() * 1000));
            alert('¡Bienvenido!');
            await updateUI();
        } else {
            alert('Error: Usuario o contraseña incorrectos');
        }
    });

    logoutBtn?.addEventListener('click', async () => {
        await removeToken();
        alert('Sesión cerrada');
        await updateUI();
    });
});
