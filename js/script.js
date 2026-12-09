// Minimal Vanilla JavaScript for Amr Hatem's portfolio

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initSearchAndFilters();
  initPostToggles();
  initCopyEmail();
  initImageLightbox();
  initHomeTyping();
  initEspressoMachine();
  initReadingProgress();
  initArticleStats();
  initArticleFeedback();
  initShareArticle();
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
  const countEl = document.getElementById('project-count');

  if (!items.length) return;

  let activeCategory = 'all';

  function updateList() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    items.forEach((item) => {
      const categories = (item.getAttribute('data-category') || '').split(/\s+/);
      const text = item.textContent.toLowerCase();
      const matchesCat = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesQuery = !query || text.includes(query);
      const isVisible = matchesCat && matchesQuery;

      item.style.display = isVisible ? '' : 'none';
      if (isVisible) visibleCount++;
    });

    if (countEl) {
      const label = document.title.includes('Blog') ? ['post', 'posts'] : ['project', 'projects'];
      countEl.textContent = `${visibleCount} ${visibleCount === 1 ? label[0] : label[1]}`;
    }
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

// 5. Copy email buttons
function initCopyEmail() {
  const copyBtns = document.querySelectorAll('[data-copy-email], #copy-email-btn');
  if (!copyBtns.length) return;

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-copy-email') || btn.getAttribute('data-email');
      if (!email || !navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(() => {
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = prev;
        }, 1500);
      });
    });
  });
}

// 7. Image Lightbox (click any .project-image to view full size)
function initImageLightbox() {
  const images = document.querySelectorAll('.project-image');
  if (!images.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close image">Close</button>
    <div class="lightbox-content">
      <img src="" alt="" />
      <p class="lightbox-caption"></p>
    </div>
  `;
  document.body.appendChild(lightbox);

  const modalImg = lightbox.querySelector('img');
  const modalCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  images.forEach((img) => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalCaption.textContent = img.alt || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}

// 8. Subtle typing animation on Home page
function initHomeTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'AWS Cloud Architect',
    'Serverless & Cloud Builder',
    'Communications & Information Engineering Student'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function tick() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 60);
    }
  }

  setTimeout(tick, 2000);
}

// 9. Fun Espresso / Cortado animation on Blog page
function initEspressoMachine() {
  const btn = document.getElementById('brew-btn');
  const cup = document.getElementById('espresso-cup');
  const status = document.getElementById('coffee-status');
  if (!btn || !cup || !status) return;

  let brewing = false;

  btn.addEventListener('click', () => {
    if (brewing) return;
    brewing = true;
    btn.disabled = true;

    cup.classList.remove('pouring');
    void cup.offsetWidth; // restart animation
    cup.classList.add('pouring');

    status.textContent = 'Grinding fresh espresso beans...';

    setTimeout(() => {
      status.textContent = 'Pulling double shot (zero sugar 😂)...';
    }, 650);

    setTimeout(() => {
      status.textContent = 'Adding warm milk for the Cortado + dates with almonds — day made! ☕';
      brewing = false;
      btn.disabled = false;
    }, 1500);
  });
}

// 10. Reading progress bar on article pages
function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

// 11. AWS Blog Engagement API Integration (API Gateway + Lambda + DynamoDB)
const BLOG_API_BASE = 'https://plrpz4u1u2.execute-api.us-east-1.amazonaws.com';

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
}

function getOrCreateVisitorId() {
  const storageKey = 'blog_visitor_id';
  let visitorId = safeStorageGet(storageKey);
  if (visitorId) return visitorId;

  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    visitorId = crypto.randomUUID();
  } else {
    // Graceful fallback if crypto.randomUUID is unavailable
    visitorId = `v-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }

  safeStorageSet(storageKey, visitorId);
  return visitorId;
}

function isValidStatsPayload(data) {
  return (
    data &&
    typeof data === 'object' &&
    typeof data.views === 'number' &&
    typeof data.likes === 'number' &&
    typeof data.dislikes === 'number'
  );
}

async function fetchArticleStats(blogId) {
  const response = await fetch(`${BLOG_API_BASE}/blogs/${encodeURIComponent(blogId)}/stats`, {
    method: 'GET'
  });
  if (!response.ok) {
    throw new Error('Failed to load article stats');
  }
  const data = await response.json();
  if (!isValidStatsPayload(data)) {
    throw new Error('Invalid stats response');
  }
  return data;
}

function renderArticleStats(stats) {
  const viewDisplay = document.getElementById('article-views');
  const likeCountEl = document.querySelector('#like-btn .count');
  const dislikeCountEl = document.querySelector('#dislike-btn .count');

  if (viewDisplay) {
    viewDisplay.textContent = `${stats.views} ${stats.views === 1 ? 'view' : 'views'}`;
  }
  if (likeCountEl) {
    likeCountEl.textContent = String(stats.likes);
  }
  if (dislikeCountEl) {
    dislikeCountEl.textContent = String(stats.dislikes);
  }
}

async function initArticleStats() {
  // Article detail page: record one view, then refresh authoritative stats
  const articleEl = document.querySelector('main[data-article-id]');
  if (articleEl) {
    const blogId = articleEl.getAttribute('data-article-id');
    if (blogId) {
      try {
        const viewRes = await fetch(
          `${BLOG_API_BASE}/blogs/${encodeURIComponent(blogId)}/views`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              visitorId: getOrCreateVisitorId()
            })
          }
        );
        if (!viewRes.ok) {
          throw new Error('Failed to record view');
        }
        const stats = await fetchArticleStats(blogId);
        renderArticleStats(stats);
      } catch {
        // Keep page functional without fake counts on network/API failure
        try {
          const stats = await fetchArticleStats(blogId);
          renderArticleStats(stats);
        } catch {
          // Leave loading/fallback text as-is
        }
      }
    }
  }

  // Blog index page: fetch view counts only (do not record a view)
  const indexCounters = document.querySelectorAll('[data-views-for]');
  if (indexCounters.length) {
    const uniqueIds = Array.from(
      new Set(
        Array.from(indexCounters)
          .map((el) => el.getAttribute('data-views-for'))
          .filter(Boolean)
      )
    );

    await Promise.all(
      uniqueIds.map(async (blogId) => {
        try {
          const stats = await fetchArticleStats(blogId);
          document.querySelectorAll(`[data-views-for="${blogId}"]`).forEach((el) => {
            el.textContent = `${stats.views} ${stats.views === 1 ? 'view' : 'views'}`;
          });
        } catch {
          // Do not show fake counts on error
        }
      })
    );
  }
}

// 12. Reader Like / Dislike feedback backed by AWS API (localStorage restores UI selection only)
function initArticleFeedback() {
  const container = document.querySelector('main[data-article-id]');
  const likeBtn = document.getElementById('like-btn');
  const dislikeBtn = document.getElementById('dislike-btn');
  if (!container || !likeBtn || !dislikeBtn) return;

  const blogId = container.getAttribute('data-article-id');
  if (!blogId) return;

  const voteStorageKey = `blog_vote_${blogId}`;
  let currentVote = safeStorageGet(voteStorageKey) || '';
  let isPending = false;

  function updateButtonStates() {
    likeBtn.classList.toggle('active', currentVote === 'like');
    dislikeBtn.classList.toggle('active', currentVote === 'dislike');
    likeBtn.setAttribute('aria-pressed', currentVote === 'like' ? 'true' : 'false');
    dislikeBtn.setAttribute('aria-pressed', currentVote === 'dislike' ? 'true' : 'false');
    likeBtn.disabled = isPending;
    dislikeBtn.disabled = isPending;
  }

  async function submitVote(selectedVote) {
    if (isPending || currentVote === selectedVote) return;

    const previousVote = currentVote;
    isPending = true;
    currentVote = selectedVote;
    updateButtonStates();

    try {
      const visitorId = getOrCreateVisitorId();
      const response = await fetch(
        `${BLOG_API_BASE}/blogs/${encodeURIComponent(blogId)}/vote`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ visitorId, vote: selectedVote })
        }
      );

      if (!response.ok) {
        throw new Error('Vote request failed');
      }

      // Use returned stats if valid, otherwise fetch authoritative stats
      let stats = null;
      try {
        const body = await response.json();
        if (isValidStatsPayload(body)) stats = body;
      } catch {
        // Ignore if response body is empty or non-JSON
      }

      if (!stats) {
        stats = await fetchArticleStats(blogId);
      }

      renderArticleStats(stats);
      safeStorageSet(voteStorageKey, selectedVote);
    } catch {
      // Restore previous button state on failure without faking counts
      currentVote = previousVote;
    } finally {
      isPending = false;
      updateButtonStates();
    }
  }

  likeBtn.addEventListener('click', () => submitVote('like'));
  dislikeBtn.addEventListener('click', () => submitVote('dislike'));

  updateButtonStates();
}

// 13. Share direct article URL
function initShareArticle() {
  const shareBtn = document.getElementById('share-btn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        const prev = shareBtn.textContent;
        shareBtn.textContent = 'Link Copied!';
        setTimeout(() => {
          shareBtn.textContent = prev;
        }, 1800);
      });
    }
  });
}

// 14. Back to top link
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
