/* ============================================================
   EduAdvisor — login.js
   ============================================================ */

function clearErrs() {
    ['errMsg', 'okMsg'].forEach(id => document.getElementById(id).classList.remove('show'));
    ['user', 'pass'].forEach(id => document.getElementById(id).classList.remove('err'));
    ['userErr', 'passErr'].forEach(id => document.getElementById(id).classList.remove('show'));
}

function doLogin() {
    clearErrs();
    const user = document.getElementById('user').value.trim();
    const pass = document.getElementById('pass').value;
    let valid  = true;

    if (!user) { setFieldErr('userErr', true, 'user'); valid = false; }
    if (!pass) { setFieldErr('passErr', true, 'pass'); valid = false; }
    if (!valid) return;

    const storedU = localStorage.getItem('regUser');
    const storedP = localStorage.getItem('regPass');
    const ok = storedU && storedP
        ? user === storedU && pass === storedP
        : user.length >= 3 && pass.length >= 6;

    if (!ok) {
        const e = document.getElementById('errMsg');
        e.textContent = '⚠ ' + (storedU
            ? 'Incorrect username or password.'
            : 'Username must be 3+ characters and password 6+ characters.');
        e.classList.add('show');
        return;
    }

    const btn = document.getElementById('loginBtn');
    btn.textContent = 'Signing in…';
    btn.disabled    = true;

    setTimeout(() => {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('username', user);
        window.location.href = 'index.html';
    }, 800);
}

document.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

