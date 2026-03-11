/* ============================================================
   EduAdvisor — shared.js
   Utility functions available on every page.
   © 2026 EduAdvisor. All rights reserved.
   ============================================================ */

/**
 * Show/hide a toast notification.
 * @param {string} msg - Message to display
 * @param {number} [duration=2800] - Auto-dismiss delay in ms
 */
function showToast(msg, duration = 2800) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
}

/**
 * Toggle show class on a field-error element and
 * add/remove .err on the associated input.
 * @param {string} errId  - ID of the .field-err element
 * @param {boolean} show
 * @param {string}  [inputId] - Optional input element to mark
 */
function setFieldErr(errId, show, inputId) {
    const el = document.getElementById(errId);
    if (el) el.classList.toggle('show', show);
    if (inputId) {
        const inp = document.getElementById(inputId);
        if (inp) inp.classList.toggle('err', show);
    }
}

/**
 * Toggle password field visibility.
 * @param {string} inputId - ID of the password input
 * @param {HTMLElement} btn - The toggle button element
 */
function togglePass(inputId, btn) {
    const field = document.getElementById(inputId);
    if (!field) return;
    const showing = field.type === 'password';
    field.type = showing ? 'text' : 'password';
    btn.textContent = showing ? '🙈' : '👁';
}

/**
 * Log the current user out and reload the page.
 */
function doLogout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    location.reload();
}

