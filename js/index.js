/* ============================================================
   EduAdvisor — index.js  (Dashboard)
   ============================================================ */

/* ── STUDY PLAN DATA (major × year) ── */
const PLANS = {
    cs: {
        title: 'Computer Science',
        1: {
            label: 'Freshman Year — Building the Foundation',
            focus: 'Establish core CS fundamentals and mathematical reasoning.',
            steps: [
                'CS101 Introduction to Programming — Python basics, control flow, functions',
                'Discrete Mathematics — logic, sets, proofs, graph theory',
                'Calculus I & II — essential for algorithms and ML coursework ahead',
                'Introduction to Computer Systems — binary, memory, basic architecture',
                'CS Lab & Study Groups — form habits early; join ACM or coding club',
                'Goal: finish the year with a solid Python foundation and 30+ credits'
            ],
            tags: ['Python', 'Discrete Math', 'Calculus', 'Logic', 'CS101']
        },
        2: {
            label: 'Sophomore Year — Core Engineering Skills',
            focus: 'Tackle the hardest fundamentals: data structures, algorithms, and databases.',
            steps: [
                'Data Structures & Algorithms — arrays, trees, graphs, sorting, Big-O',
                'Database Systems — relational model, SQL, normalization, transactions',
                'SWE632 Software Engineering — Agile, version control, design patterns',
                'Computer Organization — assembly language, CPU architecture, memory hierarchy',
                'Side project: build a full-stack web app and push it to GitHub',
                'Goal: secure a summer internship; aim for 60+ total credits'
            ],
            tags: ['Java', 'SQL', 'Git', 'Algorithms', 'OOP', 'Agile']
        },
        3: {
            label: 'Junior Year — Systems & Specialization',
            focus: 'Deep-dive into systems and begin your specialization track.',
            steps: [
                'Operating Systems — processes, threads, scheduling, virtual memory',
                'Computer Networks — TCP/IP, routing, sockets, HTTP internals',
                'Software Architecture — microservices, design patterns, scalability',
                'Elective Track — choose AI/ML (CS450) or Systems (CS480)',
                'Summer internship at a software company — aim for FAANG or top startup',
                'Goal: complete 90+ credits; finalize capstone topic by end of year'
            ],
            tags: ['C/C++', 'Networks', 'OS', 'Architecture', 'AI/ML']
        },
        4: {
            label: 'Senior Year — Capstone & Career Launch',
            focus: 'Deliver your capstone project and transition into industry.',
            steps: [
                'Senior Capstone I & II — design, build, and present a full software system',
                'Advanced Elective — Compilers, Distributed Systems, or Deep Learning',
                'Technical Interview Prep — LeetCode, system design, mock interviews',
                'Portfolio polish — clean GitHub, deploy at least 2 live projects',
                'Apply to full-time roles by October; attend career fairs each semester',
                'Goal: graduate with 120 credits, a job offer, and a public portfolio'
            ],
            tags: ['Capstone', 'System Design', 'Interviews', 'Deployment', 'Leadership']
        }
    },
    biz: {
        title: 'Business Administration',
        1: {
            label: 'Freshman Year — Business Foundations',
            focus: 'Understand the landscape of business and develop core communication skills.',
            steps: [
                'Introduction to Business Administration — industry overview, career paths',
                'Microeconomics — supply/demand, market structures, consumer theory',
                'Business Writing & Communication — memos, reports, professional email',
                'Introduction to Accounting — basic financial statements, debits & credits',
                'Join a business student organization (e.g., DECA, Enactus, or BPA)',
                'Goal: explore all business disciplines; complete 30+ credits'
            ],
            tags: ['Economics', 'Accounting', 'Communication', 'Business Basics']
        },
        2: {
            label: 'Sophomore Year — Functional Core',
            focus: 'Master the four pillars of business: finance, marketing, operations, and people.',
            steps: [
                'Financial Accounting — income statement, balance sheet, cash flow analysis',
                'Marketing Principles — 4Ps, consumer behavior, market segmentation',
                'Organizational Behavior — leadership, motivation, team dynamics',
                'Business Statistics — data interpretation, regression, decision-making',
                'Case competition participation — apply classroom knowledge to real problems',
                'Goal: declare concentration; pursue a summer internship; 60+ credits'
            ],
            tags: ['Finance', 'Marketing', 'Statistics', 'Strategy', 'Excel']
        },
        3: {
            label: 'Junior Year — Strategy & Specialization',
            focus: 'Apply analytical thinking to complex business decisions and pursue your concentration.',
            steps: [
                'Corporate Finance — capital structure, NPV, risk analysis, valuation',
                'Operations Management — process design, supply chain, quality control',
                'Business Law & Ethics — contracts, liability, regulatory compliance',
                'Concentration electives — Finance, Marketing, Management, or Entrepreneurship',
                'Internship at a corporation or consulting firm over the summer',
                'Goal: 90+ credits; refine your LinkedIn and resume for senior recruiting'
            ],
            tags: ['Valuation', 'Supply Chain', 'Business Law', 'Consulting', 'Leadership']
        },
        4: {
            label: 'Senior Year — Capstone & Career Transition',
            focus: 'Integrate all learning into a strategic capstone and launch your career.',
            steps: [
                'Strategic Management Capstone — analyze and present a real business case',
                'Global Business & International Trade — cross-cultural management, trade policy',
                'Advanced elective — Entrepreneurship, Investment Banking, or Digital Marketing',
                'Networking — alumni events, informational interviews, recruiting cycles',
                'Finalize job offers before May; prepare for MBA programs if applicable',
                'Goal: graduate with 120 credits, a full-time role or accepted to grad school'
            ],
            tags: ['Strategy', 'Capstone', 'Global Business', 'Networking', 'MBA Prep']
        }
    },
    is: {
        title: 'Information Systems',
        1: {
            label: 'Freshman Year — Technology & Business Foundations',
            focus: 'Understand how technology and business intersect in modern organizations.',
            steps: [
                'Introduction to Information Systems — IS role in organizations, digital transformation',
                'Business Computing — spreadsheets, databases, productivity tools',
                'Technical Writing — documenting systems, writing user stories and requirements',
                'Principles of Management — planning, organizing, leading, controlling',
                'Get comfortable with Microsoft Office Suite and basic SQL queries',
                'Goal: understand the IS landscape; complete 30+ credits'
            ],
            tags: ['SQL basics', 'Excel', 'IS Fundamentals', 'Management', 'Technical Writing']
        },
        2: {
            label: 'Sophomore Year — Data & Infrastructure',
            focus: 'Build hands-on skills in databases, networking, and project delivery.',
            steps: [
                'Database Management Systems — ERDs, relational design, advanced SQL',
                'Networking Fundamentals — OSI model, TCP/IP, LAN/WAN, subnetting',
                'IT Project Management — Agile, Scrum, PMBOK basics, stakeholder management',
                'Business Analysis — requirements gathering, process modeling, use cases',
                'Build a small database-backed web app as a portfolio project',
                'Goal: 60+ credits; apply for IT helpdesk or junior analyst internship'
            ],
            tags: ['SQL', 'Networking', 'Agile', 'BPMN', 'Business Analysis']
        },
        3: {
            label: 'Junior Year — Security, Systems & Integration',
            focus: 'Tackle enterprise-level systems, security, and application development.',
            steps: [
                'Network Security — firewalls, VPNs, threat modeling, cybersecurity frameworks',
                'Enterprise Systems (ERP) — SAP/Oracle basics, business process integration',
                'Web Application Development — HTML/CSS/JS, REST APIs, backend basics',
                'Systems Analysis & Design — SDLC, UML diagrams, prototyping',
                'Summer internship in IT, systems administration, or business analysis',
                'Goal: 90+ credits; pursue CompTIA Security+ or AWS Cloud Practitioner cert'
            ],
            tags: ['Cybersecurity', 'ERP', 'REST APIs', 'UML', 'Cloud', 'CompTIA']
        },
        4: {
            label: 'Senior Year — Strategy, Governance & Career Launch',
            focus: 'Lead IS initiatives and position yourself for IT management or consulting.',
            steps: [
                'IS Strategy & Governance — IT alignment, COBIT, risk management frameworks',
                'Cloud Architecture & Solutions — AWS/Azure deployment, cloud security',
                'Senior Capstone — design and present an enterprise IS solution',
                'Elective — Data Warehousing, Cybersecurity Management, or Digital Transformation',
                'Prepare for roles: Business Analyst, Systems Analyst, IT Consultant, PM',
                'Goal: graduate with 120 credits; certifications in cloud or project management'
            ],
            tags: ['COBIT', 'Cloud Architecture', 'Capstone', 'IT Governance', 'Consulting']
        }
    },
    dae: {
        title: 'Data Analytics Engineering',
        1: {
            label: 'Freshman Year — Data & Math Foundations',
            focus: 'Develop the quantitative and programming skills that underpin all analytics.',
            steps: [
                'Foundations of Data Analytics — data types, collection methods, basic visualization',
                'Statistics I — descriptive stats, probability distributions, hypothesis testing',
                'Python for Data — pandas, NumPy, Jupyter notebooks, data manipulation',
                'Introduction to Databases — relational model, basic SQL for analytics',
                'Start a personal data project (e.g., analyze a public dataset on Kaggle)',
                'Goal: be comfortable with Python and SQL; complete 30+ credits'
            ],
            tags: ['Python', 'Statistics', 'SQL', 'pandas', 'NumPy', 'Kaggle']
        },
        2: {
            label: 'Sophomore Year — Analysis & Modeling',
            focus: 'Apply statistical methods and build your first predictive models.',
            steps: [
                'Statistics II — regression analysis, ANOVA, confidence intervals',
                'Machine Learning I — supervised learning, classification, decision trees, scikit-learn',
                'SQL & Data Wrangling — joins, window functions, CTEs, data cleaning pipelines',
                'Data Visualization — Tableau, Matplotlib, storytelling with data principles',
                'Kaggle competition entry or campus data challenge — build your portfolio',
                'Goal: 60+ credits; apply for data analyst or research assistant internship'
            ],
            tags: ['scikit-learn', 'Regression', 'Tableau', 'Data Cleaning', 'Visualization']
        },
        3: {
            label: 'Junior Year — Engineering at Scale',
            focus: 'Move from analysis to engineering — build production-grade data pipelines.',
            steps: [
                'Big Data Engineering — Hadoop, Spark, distributed computing, cloud storage',
                'Advanced Machine Learning — ensemble methods, neural networks, model tuning',
                'Natural Language Processing — text preprocessing, embeddings, sentiment analysis',
                'Data Pipeline & ETL — Airflow, dbt, data warehouse design (Snowflake/BigQuery)',
                'Summer internship at a data-driven company; contribute to a real ML product',
                'Goal: 90+ credits; publish an end-to-end ML project on GitHub'
            ],
            tags: ['Spark', 'NLP', 'ETL', 'Airflow', 'BigQuery', 'Deep Learning']
        },
        4: {
            label: 'Senior Year — Production ML & Career Launch',
            focus: 'Deploy models, master MLOps, and transition into a data engineering or science role.',
            steps: [
                'Data Science Capstone — full pipeline from raw data to deployed model',
                'MLOps & Deployment — Docker, model serving, CI/CD for ML, monitoring drift',
                'Advanced Elective — Computer Vision, Recommender Systems, or A/B Testing',
                'Portfolio: 3 end-to-end projects with documented code on GitHub/Kaggle',
                'Target roles: Data Scientist, ML Engineer, Analytics Engineer, Data Engineer',
                'Goal: graduate with 120 credits; AWS ML Specialty or Google Data Engineer cert'
            ],
            tags: ['MLOps', 'Docker', 'Capstone', 'Model Deployment', 'A/B Testing', 'Certifications']
        }
    }
};

/* ── SEMESTER SCHEDULE DATA ── */
const SCHEDS = {
    cs: {
        spring: ['Algorithm Design (3cr)', 'Database Systems (3cr)', 'Software Engineering (3cr)', 'Technical Writing (3cr)', 'CS Elective (3cr)'],
        summer: ['Software Dev Internship', 'Open Source Contribution Project'],
        fall:   ['Operating Systems (3cr)', 'Computer Networks (3cr)', 'Web Development (3cr)', 'AI Foundations (3cr)', 'Capstone Prep (3cr)']
    },
    biz: {
        spring: ['Financial Accounting (3cr)', 'Marketing Principles (3cr)', 'Microeconomics (3cr)', 'Business Communication (3cr)', 'Elective (3cr)'],
        summer: ['Business Internship', 'Case Competition Workshop'],
        fall:   ['Corporate Finance (3cr)', 'Business Ethics (3cr)', 'Operations Mgmt (3cr)', 'Organizational Behavior (3cr)', 'Capstone (3cr)']
    },
    is: {
        spring: ['Intro to IS (3cr)', 'Database Management (3cr)', 'IT Project Mgmt (3cr)', 'Business Analysis (3cr)', 'Elective (3cr)'],
        summer: ['IT Internship', 'Cloud Certification Prep'],
        fall:   ['Network Security (3cr)', 'Web Applications (3cr)', 'Systems Analysis (3cr)', 'Enterprise Systems (3cr)', 'Capstone Prep (3cr)']
    },
    dae: {
        spring: ['Foundations of Analytics (3cr)', 'Statistics (3cr)', 'SQL & Data Wrangling (3cr)', 'Python for Data (3cr)', 'Elective (3cr)'],
        summer: ['Analytics Internship', 'Kaggle Competition Project'],
        fall:   ['Machine Learning (3cr)', 'Predictive Analytics (3cr)', 'Data Visualization (3cr)', 'Big Data Engineering (3cr)', 'Capstone (3cr)']
    }
};

/* ── GPA TRACKER ── */
let grades = JSON.parse(localStorage.getItem('edu_grades') || '[]');

function recalc() {
    if (!grades.length) {
        document.getElementById('gpaNum').textContent = '—';
        document.getElementById('gpaBar').style.width = '0%';
        document.getElementById('sGPA').textContent = '—';
        return;
    }
    const pts = grades.reduce((s, g) => s + g.grade * g.cr, 0);
    const cr  = grades.reduce((s, g) => s + g.cr, 0);
    const gpa = (pts / cr).toFixed(2);
    document.getElementById('gpaNum').textContent = gpa;
    document.getElementById('gpaBar').style.width = (parseFloat(gpa) / 4 * 100) + '%';
    document.getElementById('sGPA').textContent = gpa;
}

function renderLog() {
    const el = document.getElementById('gradeLog');
    if (!grades.length) {
        el.innerHTML = '<p style="font-size:.76rem;color:var(--muted);text-align:center;padding:.4rem">No courses added yet.</p>';
        return;
    }
    el.innerHTML = grades.slice().reverse().map((g, ri) =>
        `<div class="grade-entry">
            <span style="flex:1;font-weight:500">${g.name}</span>
            <span style="color:var(--muted)">${g.cr}cr</span>
            <span style="font-weight:700;color:var(--teal)">${g.gradeStr}</span>
            <button onclick="removeGrade(${grades.length - 1 - ri})"
                style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:.9rem;padding:0">×</button>
        </div>`
    ).join('');
}

function addGrade() {
    const name     = document.getElementById('gcName').value.trim() || 'Course';
    const cr       = parseInt(document.getElementById('gcCr').value);
    const grade    = parseFloat(document.getElementById('gcGr').value);
    const gradeStr = document.getElementById('gcGr').selectedOptions[0].text.split(' ')[0];
    grades.push({ name, cr, grade, gradeStr });
    localStorage.setItem('edu_grades', JSON.stringify(grades));
    document.getElementById('gcName').value = '';
    recalc();
    renderLog();
    showToast('Grade added ✓');
}

function removeGrade(i) {
    grades.splice(i, 1);
    localStorage.setItem('edu_grades', JSON.stringify(grades));
    recalc();
    renderLog();
}

/* ── STUDY PLAN ── */
function genPlan() {
    const m  = document.getElementById('majSel').value;
    const yr = parseInt(document.getElementById('yrSel').value);
    if (!m) { showToast('Please select a major first.'); return; }
    const major = PLANS[m];
    const yp    = major[yr];
    document.getElementById('planTit').textContent = major.title + ' — ' + yp.label;
    document.getElementById('planUl').innerHTML =
        '<li style="font-style:italic;color:var(--slate);border-bottom:1px solid rgba(10,143,130,.15);padding-bottom:6px;margin-bottom:4px">🎯 Focus: ' + yp.focus + '</li>' +
        yp.steps.map(s => '<li>' + s + '</li>').join('');
    document.getElementById('planTags').innerHTML = yp.tags.map(t => '<span class="tag">' + t + '</span>').join('');
    document.getElementById('planRp').classList.add('show');
}

/* ── SCHEDULE BUILDER ── */
function buildSched() {
    const m    = document.getElementById('majSel').value;
    const sem  = document.getElementById('semSel').value;
    const load = document.getElementById('loadSel').value;
    const mode = document.getElementById('modeSel').value;
    if (!m) { showToast('Select a major in the Study Plan section first.'); return; }
    const all  = SCHEDS[m][sem];
    const n    = load === 'full' ? 5 : load === 'part' ? 3 : 2;
    const shown = all.slice(0, n);
    const semLabel = sem.charAt(0).toUpperCase() + sem.slice(1);
    document.getElementById('schedTit').textContent = `${semLabel} — ${PLANS[m].title} (${mode})`;
    document.getElementById('schedUl').innerHTML = shown.map(c =>
        `<li class="sch-item"><div class="sch-dot"></div><span style="flex:1">${c}</span><span class="sch-badge">${mode}</span></li>`
    ).join('');
    document.getElementById('schedRp').classList.add('show');
    updStats();
}

/* ── STATS ── */
function updStats() {
    const cr = parseInt(document.getElementById('creds').value) || 0;
    document.getElementById('sCreds').textContent = cr;
    document.getElementById('sProg').textContent = Math.min(Math.round(cr / 120 * 100), 100) + '%';
}

/* ── EXPORT PLAN ── */
function exportPlan() {
    const m  = document.getElementById('majSel').value;
    const yr = parseInt(document.getElementById('yrSel').value);
    if (!m) { showToast('Generate a plan first.'); return; }
    const major = PLANS[m];
    const yp    = major[yr];
    const sep   = '='.repeat(44);
    const txt   =
        'EDUADVISOR — STUDY PLAN\n' + sep + '\n' +
        major.title + '\n' + yp.label + '\n\n' +
        'Focus: ' + yp.focus + '\n\n' +
        'Courses & Milestones:\n' +
        yp.steps.map((s, i) => (i + 1) + '. ' + s).join('\n') + '\n\n' +
        'Key Skills: ' + yp.tags.join(', ') + '\n\n' +
        'Generated: ' + new Date().toLocaleDateString() + '\n' +
        '© 2026 EduAdvisor. All rights reserved.';
    const a = document.createElement('a');
    a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(txt);
    a.download = 'study-plan-yr' + yr + '.txt';
    a.click();
    showToast('Plan exported ✓');
}

/* ── RESET ── */
function resetAll() {
    if (!confirm('Reset all saved GPA data?')) return;
    grades = [];
    localStorage.removeItem('edu_grades');
    recalc();
    renderLog();
    document.getElementById('planRp').classList.remove('show');
    document.getElementById('schedRp').classList.remove('show');
    document.getElementById('creds').value = '';
    updStats();
    showToast('Data cleared.');
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', function () {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const username = localStorage.getItem('username') || 'Student';
    const now      = new Date();
    const h        = now.getHours();

    document.getElementById('tGreet').textContent = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
    document.getElementById('dateStr').textContent = now.toLocaleDateString('en-US', {
        weekday: 'short', year: 'numeric', month: 'long', day: 'numeric'
    });

    if (loggedIn) {
        document.getElementById('guestView').style.display  = 'none';
        document.getElementById('dashView').style.display   = 'block';
        document.getElementById('dName').textContent        = username;
        document.getElementById('navLinks').style.display   = 'flex';
        document.getElementById('navSep').style.display     = 'block';
        document.getElementById('navNotif').style.display   = 'grid';
        document.getElementById('navAuth').style.display    = 'none';

        document.getElementById('heroCta').innerHTML =
            '<a href="#dashView" onclick="document.getElementById(\'dashView\').scrollIntoView({behavior:\'smooth\'});return false" class="btn btn-gold btn-lg">Go to Dashboard ↓</a>';

        recalc();
        renderLog();
        loadProfile();
    }
});

/* ── PROFILE CARD (dashboard only) ── */

function openProfile() {
    document.getElementById('navProfile').classList.remove('open');
    const card = document.getElementById('profileCard');
    card.style.display = 'block';
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function loadProfile() {
    const name  = localStorage.getItem('username')  || '—';
    const email = localStorage.getItem('userEmail') || '—';
    const major = localStorage.getItem('userMajor') || '—';
    const year  = localStorage.getItem('userYear')  || 'Freshman';
    const init  = name[0].toUpperCase();

    // Nav dropdown (profile-nav.js handles init; we refresh here after save)
    const navAv = document.getElementById('navAvatar');
    const navUn = document.getElementById('navUname');
    const pdAv  = document.getElementById('pdAvatar');
    const pdNm  = document.getElementById('pdName');
    const pdEm  = document.getElementById('pdEmail');
    const pdMj  = document.getElementById('pdMajor');
    if (navAv) navAv.textContent = init;
    if (navUn) navUn.textContent = name;
    if (pdAv)  pdAv.textContent  = init;
    if (pdNm)  pdNm.textContent  = name;
    if (pdEm)  pdEm.textContent  = email || 'No email set';
    if (pdMj)  pdMj.textContent  = major !== '—' ? major : '';

    // Profile card display
    document.getElementById('profileAvatarBig').textContent = init;
    document.getElementById('profileFullname').textContent  = name;
    document.getElementById('profileMajorDisplay').textContent = major !== '—' ? major + ' · ' + year : 'No major set';

    // Profile stats strip
    document.getElementById('psMajor').textContent = major !== '—' ? major.split(' ').map(w=>w[0]).join('').slice(0,4) : '—';
    document.getElementById('psYear').textContent  = year.replace('Freshman','Fr.').replace('Sophomore','So.').replace('Junior','Jr.').replace('Senior','Sr.');
    document.getElementById('psGPA').textContent   = document.getElementById('gpaNum').textContent;

    // Pre-fill edit form
    document.getElementById('peName').value  = name !== '—' ? name : '';
    document.getElementById('peEmail').value = email !== '—' ? email : '';
    document.getElementById('peMajor').value = major !== '—' ? major : '';
    document.getElementById('peYear').value  = year;

    // Show profile card & nav profile
    document.getElementById('navProfile').style.display = 'flex';
    document.getElementById('profileCard').style.display = 'block';
}

function toggleEditProfile() {
    const edit = document.getElementById('profileEdit');
    edit.style.display = edit.style.display === 'none' ? 'block' : 'none';
}

function saveProfile() {
    const name  = document.getElementById('peName').value.trim();
    const email = document.getElementById('peEmail').value.trim();
    const major = document.getElementById('peMajor').value;
    const year  = document.getElementById('peYear').value;

    if (!name) { showToast('Please enter a display name.'); return; }

    localStorage.setItem('username',  name);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userMajor', major);
    localStorage.setItem('userYear',  year);

    loadProfile();
    toggleEditProfile();
    showToast('Profile saved ✓');
}

