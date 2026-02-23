/* ============================================
   QA WITH AMAR — SCRIPT v2
   ============================================ */

// LOADER
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('done'), 1500);
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

// HAMBURGER
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); document.getElementById('navLinks').classList.remove('open'); }
  });
});

// THEME TOGGLE
let isDark = true;
document.getElementById('themeToggle').addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('light-mode', !isDark);
  document.getElementById('themeToggle').innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// CODE TYPER
const lines = [
  '<span style="color:#58a6ff">import</span> requests',
  '<span style="color:#58a6ff">import</span> pytest',
  '',
  '<span style="color:#7ee787">def</span> <span style="color:#d2a8ff">test_login_api</span>():',
  '    url = <span style="color:#a5d6ff">"https://api.qa-amar.dev/login"</span>',
  '    payload = {',
  '        <span style="color:#a5d6ff">"username"</span>: <span style="color:#a5d6ff">"amar"</span>,',
  '        <span style="color:#a5d6ff">"password"</span>: <span style="color:#a5d6ff">"test@123"</span>',
  '    }',
  '    res = requests.<span style="color:#d2a8ff">post</span>(url, json=payload)',
  '    <span style="color:#58a6ff">assert</span> res.status_code == <span style="color:#79c0ff">200</span>',
  '    <span style="color:#58a6ff">assert</span> <span style="color:#a5d6ff">"token"</span> <span style="color:#58a6ff">in</span> res.json()',
  '    <span style="color:#8b949e"># ✅ PASS — 118ms</span>',
];

const codeEl = document.getElementById('codeTyper');
if (codeEl) {
  let li = 0, typed = '';
  function typeNext() {
    if (li >= lines.length) { codeEl.innerHTML = typed + '<span class="cursor-blink">▌</span>'; return; }
    const line = lines[li];
    const div = document.createElement('div'); div.innerHTML = line;
    typed += line + '\n';
    codeEl.innerHTML = typed + '<span class="cursor-blink">▌</span>';
    li++;
    setTimeout(typeNext, li === 1 ? 180 : line === '' ? 120 : 140);
  }
  setTimeout(typeNext, 1700);
}

// COUNTER ANIMATION
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const step = target / 60;
  let cur = 0;
  const t = setInterval(() => {
    cur += step;
    if (cur >= target) { el.textContent = target.toLocaleString(); clearInterval(t); }
    else el.textContent = Math.floor(cur).toLocaleString();
  }, 20);
}

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.stat-num').forEach(animateCounter);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.topic-card, .article-card').forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-d1');
  if (i % 3 === 2) el.classList.add('reveal-d2');
  observer.observe(el);
});
document.querySelectorAll('.section-header, .hero-stats, .about-container, .newsletter-inner').forEach(el => {
  el.classList.add('reveal'); observer.observe(el);
});

// ARTICLE FILTER
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.article-card').forEach(card => {
      const match = f === 'all' || card.dataset.cat === f;
      const searchVal = document.getElementById('searchInput').value.toLowerCase();
      const textMatch = card.textContent.toLowerCase().includes(searchVal);
      card.classList.toggle('hidden', !match || !textMatch);
    });
  });
});

// SEARCH
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    document.querySelectorAll('.article-card').forEach(card => {
      const textMatch = card.textContent.toLowerCase().includes(q);
      const filterMatch = activeFilter === 'all' || card.dataset.cat === activeFilter;
      card.classList.toggle('hidden', !textMatch || !filterMatch);
    });
  });
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput?.focus();
    searchInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (e.key === 'Escape') searchInput?.blur();
});

// NEWSLETTER
document.getElementById('subscribeBtn')?.addEventListener('click', () => {
  const email = document.getElementById('emailInput').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('emailInput').style.borderColor = '#ec4899';
    setTimeout(() => document.getElementById('emailInput').style.borderColor = '', 2000);
    return;
  }
  document.getElementById('emailInput').value = '';
  document.getElementById('nlSuccess').classList.add('show');
  const btn = document.getElementById('subscribeBtn');
  btn.innerHTML = '✓ Subscribed!'; btn.style.background = 'var(--green)';
  setTimeout(() => {
    btn.innerHTML = 'Subscribe <i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    document.getElementById('nlSuccess').classList.remove('show');
  }, 4000);
});
document.getElementById('emailInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('subscribeBtn').click();
});

console.log('%c QA with AMAR ', 'background:#00d9ff;color:#000;font-size:16px;font-weight:bold;padding:6px 14px;border-radius:6px;');
console.log('%c 🧪 Manual | API | SQL | Selenium | AI Testing | ISTQB', 'color:#00ff87;font-family:monospace;font-size:12px;');
