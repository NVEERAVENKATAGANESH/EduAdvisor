/* ============================================================
   EduAdvisor — signup.js
   ============================================================ */

function strength(v) {
    const fill = document.getElementById('sFill');
    const lbl  = document.getElementById('sLbl');
    let s = 0;
    if (v.length >= 8)          s++;
    if (/[A-Z]/.test(v))        s++;
    if (/[0-9]/.test(v))        s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    const lvls = [
        { w: '0%',   c: '#c0392b', t: '' },
        { w: '22%',  c: '#c0392b', t: 'Weak' },
        { w: '50%',  c: '#e67e22', t: 'Fair' },
        { w: '75%',  c: '#2980b9', t: 'Good' },
        { w: '100%', c: '#0a8f82', t: 'Strong ✓' }
    ];
    const l = lvls[Math.min(s, 4)];
    fill.style.cssText = `width:${l.w};background:${l.c}`;
    lbl.textContent    = l.t;
    lbl.style.color    = l.c;
}

function clearAll() {
    ['errMsg', 'okMsg'].forEach(id => document.getElementById(id).classList.remove('show'));
    ['fnErr', 'lnErr', 'emErr', 'unErr', 'pwErr', 'cfErr', 'cnErr'].forEach(id => setFieldErr(id, false));
    ['fname', 'lname', 'email', 'newUser', 'newPass', 'conf'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('err');
    });
}

function doSignup() {
    clearAll();
    const fn = document.getElementById('fname').value.trim();
    const ln = document.getElementById('lname').value.trim();
    const em = document.getElementById('email').value.trim();
    const un = document.getElementById('newUser').value.trim();
    const pw = document.getElementById('newPass').value;
    const cf = document.getElementById('conf').value;
    const cn = document.getElementById('consent').checked;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let ok = true;

    if (!fn)               { setFieldErr('fnErr', true, 'fname');   ok = false; }
    if (!ln)               { setFieldErr('lnErr', true, 'lname');   ok = false; }
    if (!emailRe.test(em)) { setFieldErr('emErr', true, 'email');   ok = false; }
    if (un.length < 3)     { setFieldErr('unErr', true, 'newUser'); ok = false; }
    if (pw.length < 8)     { setFieldErr('pwErr', true, 'newPass'); ok = false; }
    if (pw !== cf)         { setFieldErr('cfErr', true, 'conf');    ok = false; }
    if (!cn)               { setFieldErr('cnErr', true);            ok = false; }
    if (!ok) return;

    const btn = document.getElementById('signBtn');
    btn.textContent = 'Creating account…';
    btn.disabled    = true;

    setTimeout(() => {
        localStorage.setItem('regUser',   un);
        localStorage.setItem('regPass',   pw);
        localStorage.setItem('loggedIn',  'true');
        localStorage.setItem('username',  fn);
        document.getElementById('okMsg').classList.add('show');
        setTimeout(() => window.location.href = 'index.html', 1200);
    }, 900);
}

document.addEventListener('keydown', e => { if (e.key === 'Enter') doSignup(); });

