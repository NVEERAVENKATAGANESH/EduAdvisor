/* ============================================================
   EduAdvisor — financialAid.js
   ============================================================ */

/* ── STEPPER ── */
function updateStepper(cur) {
    for (let i = 1; i <= 3; i++) {
        const circle = document.getElementById('sc' + i);
        circle.classList.remove('done', 'active');
        if (i < cur)      circle.classList.add('done');
        else if (i === cur) circle.classList.add('active');

        const lbl = circle.nextElementSibling;
        if (lbl && lbl.classList) lbl.classList.toggle('active', i === cur);
    }
    const c12 = document.getElementById('sc12');
    const c23 = document.getElementById('sc23');
    if (c12) c12.classList.toggle('done', cur > 1);
    if (c23) c23.classList.toggle('done', cur > 2);
}

/* ── STEP NAVIGATION ── */
function nextStep(from) {
    if (from === 1) {
        const fn  = document.getElementById('fullName').value.trim();
        const sid = document.getElementById('studentId').value.trim();
        const em  = document.getElementById('email').value.trim();
        const yr  = document.getElementById('yearStudy').value;
        const emp = document.getElementById('empStatus').value;
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let ok = true;

        [
            ['fnErr',  !!fn,              'fullName'],
            ['sidErr', !!sid,             'studentId'],
            ['emErr',  emailRe.test(em),  'email'],
            ['yrErr',  !!yr,              'yearStudy'],
            ['empErr', !!emp,             'empStatus']
        ].forEach(([err, valid, field]) => {
            setFieldErr(err, !valid, field);
            if (!valid) ok = false;
        });

        if (!ok) {
            const b = document.getElementById('s1Err');
            b.textContent = 'Please fill in all required fields.';
            b.classList.add('show');
            return;
        }
        document.getElementById('s1Err').classList.remove('show');
    }

    if (from === 2) {
        const sel = Array.from(document.querySelectorAll('.aid-type.selected'));
        const amt = document.getElementById('aidAmount').value;
        let ok = true;

        if (!sel.length) { setFieldErr('aidErr', true);           ok = false; }
        else              { setFieldErr('aidErr', false); }

        if (!amt) { setFieldErr('amtErr', true, 'aidAmount');  ok = false; }
        else      { setFieldErr('amtErr', false, 'aidAmount'); }

        if (!ok) {
            const b = document.getElementById('s2Err');
            b.textContent = 'Please complete all required fields.';
            b.classList.add('show');
            return;
        }
        document.getElementById('s2Err').classList.remove('show');
    }

    document.getElementById('step' + from).style.display       = 'none';
    document.getElementById('step' + (from + 1)).style.display = 'block';
    updateStepper(from + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(cur) {
    document.getElementById('step' + cur).style.display       = 'none';
    document.getElementById('step' + (cur - 1)).style.display = 'block';
    updateStepper(cur - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── AID TYPE CARD TOGGLE ── */
function toggleAid(el) {
    el.classList.toggle('selected');
    el.querySelector('input').checked = el.classList.contains('selected');
}

/* ── SUBMIT ── */
function submitForm() {
    const det = document.getElementById('details').value.trim();
    const cn  = document.getElementById('consent').checked;
    let ok    = true;

    setFieldErr('dtErr', !det, 'details'); if (!det) ok = false;
    setFieldErr('cnErr', !cn);            if (!cn)  ok = false;

    if (!ok) {
        const b = document.getElementById('s3Err');
        b.textContent = 'Please complete all required fields.';
        b.classList.add('show');
        return;
    }
    document.getElementById('s3Err').classList.remove('show');

    const btn = document.getElementById('submitBtn');
    btn.textContent = 'Submitting…';
    btn.disabled    = true;

    setTimeout(() => {
        const ref = 'FA-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        sessionStorage.setItem('aidRef',   ref);
        sessionStorage.setItem('aidName',  document.getElementById('fullName').value.trim());
        sessionStorage.setItem('aidEmail', document.getElementById('email').value.trim());
        sessionStorage.setItem('aidId',    document.getElementById('studentId').value.trim());

        const selectedTypes = Array.from(document.querySelectorAll('.aid-type.selected'))
            .map(el => el.querySelector('strong').textContent.trim());
        sessionStorage.setItem('aidTypes', JSON.stringify(selectedTypes));

        window.location.href = 'submission-page.html';
    }, 1000);
}

/* ── CLEAR & RESET ── */
function clearForm() {
    ['fullName', 'studentId', 'email', 'phone', 'details'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    ['yearStudy', 'empStatus', 'aidAmount', 'source'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('firstGen').checked = false;
    document.getElementById('consent').checked  = false;
    document.querySelectorAll('.aid-type.selected').forEach(el => {
        el.classList.remove('selected');
        el.querySelector('input').checked = false;
    });
    showToast('Form cleared.');
}

function submitAnother() {
    clearForm();
    document.getElementById('submitBtn').textContent = 'Submit Inquiry';
    document.getElementById('submitBtn').disabled    = false;
    document.getElementById('stepper').style.display    = 'flex';
    document.getElementById('formCard').style.display   = 'block';
    document.getElementById('successCard').classList.remove('show');
    document.getElementById('step1').style.display = 'block';
    ['step2', 'step3'].forEach(id => document.getElementById(id).style.display = 'none');
    updateStepper(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── INIT ── */
updateStepper(1);

