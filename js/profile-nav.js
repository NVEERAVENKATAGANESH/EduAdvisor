/* ============================================================
   EduAdvisor — profile-nav.js
   Populates and controls the nav profile dropdown on every page.
   ============================================================ */

function initProfileNav() {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    if (!loggedIn) return;

    const name  = localStorage.getItem('username')  || 'Student';
    const email = localStorage.getItem('userEmail') || '';
    const major = localStorage.getItem('userMajor') || '';
    const init  = name[0].toUpperCase();

    // Show the profile pill
    const navProfile = document.getElementById('navProfile');
    if (!navProfile) return;
    navProfile.style.display = 'flex';

    // Populate avatar + name in the pill
    const navAvatar = document.getElementById('navAvatar');
    const navUname  = document.getElementById('navUname');
    if (navAvatar) navAvatar.textContent = init;
    if (navUname)  navUname.textContent  = name;

    // Populate dropdown header
    const pdAvatar = document.getElementById('pdAvatar');
    const pdName   = document.getElementById('pdName');
    const pdEmail  = document.getElementById('pdEmail');
    const pdMajor  = document.getElementById('pdMajor');
    if (pdAvatar) pdAvatar.textContent = init;
    if (pdName)   pdName.textContent   = name;
    if (pdEmail)  pdEmail.textContent  = email || 'No email set';
    if (pdMajor)  pdMajor.textContent  = major || '';

    // Hide the plain sign-in/out buttons if present
    const navAuth = document.getElementById('navAuth');
    const navOut  = document.getElementById('navOut');
    if (navAuth) navAuth.style.display = 'none';
    if (navOut)  navOut.style.display  = 'none';
}

function toggleProfileMenu() {
    const np = document.getElementById('navProfile');
    if (np) np.classList.toggle('open');
}

// Close dropdown on outside click
document.addEventListener('click', function(e) {
    const np = document.getElementById('navProfile');
    if (np && !np.contains(e.target)) np.classList.remove('open');
});

// Run on every page load
document.addEventListener('DOMContentLoaded', initProfileNav);

