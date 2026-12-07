// Minimal Vanilla JavaScript for Amr Hatem's portfolio

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initSearchAndFilters();
  initPostToggles();
  initCopyEmail();
  initContactForm();
  initBackToTop();
});

// 1. Dark / Light mode toggle with keyboard shortcut ('t')
function initTheme() {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
      themeBtn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  applyTheme(savedTheme);

  function toggleTheme() {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // Press 't' outside inputs to toggle theme
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key.toLowerCase() === 't' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      toggleTheme();
    }
  });
}

// 2. Mobile navigation menu toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.textContent = isOpen ? 'Close' : 'Menu';
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// 3. Live search + category filters (Projects & Blog)
function initSearchAndFilters() {
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('[data-category]');

  if (!items.length) return;

  let activeCategory = 'all';

  function updateList() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    items.forEach((item) => {
      const cat = item.getAttribute('data-category');
      const text = item.textContent.toLowerCase();
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !query || text.includes(query);
      item.style.display = matchesCat && matchesQuery ? 'block' : 'none';
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', updateList);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateList();
    });
  });
}

// 4. Expand / collapse blog post content
function initPostToggles() {
  const toggleBtns = document.querySelectorAll('[data-toggle-post]');
  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-post');
      const content = document.getElementById(targetId);
      if (!content) return;
      const isHidden = content.style.display === 'none';
      content.style.display = isHidden ? 'block' : 'none';
      btn.textContent = isHidden ? 'Hide' : 'Read more';
    });
  });
}

// 5. Copy email button
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email || !navigator.clipboard) return;
    navigator.clipboard.writeText(email).then(() => {
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 1500);
    });
  });
}

// 6. Contact form validation
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      return;
    }

    status.textContent = `Thanks, ${name}. Your message is ready (static site — no backend connected).`;
    form.reset();
  });
}

// 7. Back to top link
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
