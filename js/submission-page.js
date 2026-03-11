/* ============================================================
   EduAdvisor — submission-page.js
   ============================================================ */

/* ── REFERENCE NUMBER ── */
const stored = sessionStorage.getItem('aidRef');
const ref    = stored || ('FA-' + Math.random().toString(36).substring(2, 8).toUpperCase());
if (!stored) sessionStorage.setItem('aidRef', ref);
document.getElementById('refCode').textContent = ref;

/* ── POPULATE SUMMARY ── */
const now     = new Date();
const dateStr = now.toLocaleString('en-US', {
    weekday: 'short', year: 'numeric', month: 'long',
    day: 'numeric', hour: '2-digit', minute: '2-digit'
});
document.getElementById('sumDate').textContent = dateStr;
document.getElementById('tlDate').textContent  = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
document.getElementById('sumRef').textContent  = ref;

const summaryFields = {
    sumName:  sessionStorage.getItem('aidName')  || localStorage.getItem('username') || '—',
    sumEmail: sessionStorage.getItem('aidEmail') || '—',
    sumId:    sessionStorage.getItem('aidId')    || '—'
};
Object.entries(summaryFields).forEach(([id, val]) => {
    document.getElementById(id).textContent = val;
});

/* ── AID TYPE BADGES ── */
const aidTypes = JSON.parse(sessionStorage.getItem('aidTypes') || 'null');
const aidEl    = document.getElementById('sumAid');
if (aidTypes && aidTypes.length) {
    const colors = ['badge-teal', 'badge-gold', 'badge-cobalt', 'badge-teal'];
    aidEl.innerHTML = aidTypes.map((t, i) =>
        `<span class="badge ${colors[i % colors.length]}">${t}</span>`
    ).join('');
} else {
    aidEl.innerHTML = '<span class="badge badge-teal">Inquiry Submitted</span>';
}

/* ── COPY REFERENCE ── */
function copyRef() {
    const onSuccess = () => showToast('Reference number copied ✓');
    if (navigator.clipboard) {
        navigator.clipboard.writeText(ref).then(onSuccess).catch(() => fallbackCopy());
    } else {
        fallbackCopy();
    }
}

function fallbackCopy() {
    const el = document.createElement('input');
    el.value = ref;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Reference number copied ✓');
}

/* ── CLEAR SESSION ON BACK NAVIGATION ── */
window.addEventListener('pageshow', e => {
    if (e.persisted) sessionStorage.removeItem('aidRef');
});

