const API_BASE = '/api';

// ─── Token Helpers ──────────────────────────────────────────────────────────
const getToken = () => localStorage.getItem('blog_token');
const getUser  = () => JSON.parse(localStorage.getItem('blog_user') || 'null');
const setAuth  = (token, user) => {
  localStorage.setItem('blog_token', token);
  localStorage.setItem('blog_user', JSON.stringify(user));
};
const clearAuth = () => {
  localStorage.removeItem('blog_token');
  localStorage.removeItem('blog_user');
};
const isLoggedIn = () => !!getToken();

// ─── Core Fetch ─────────────────────────────────────────────────────────────
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const config = {
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...options
  };
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }
  const res = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || data.errors?.[0]?.msg || 'Request failed');
  return data;
}

// ─── Auth API ────────────────────────────────────────────────────────────────
const authAPI = {
  register: (body) => apiFetch('/auth/register', { method: 'POST', body }),
  login:    (body) => apiFetch('/auth/login',    { method: 'POST', body }),
  me:       ()     => apiFetch('/auth/me'),
  updateProfile: (body) => apiFetch('/auth/profile', { method: 'PUT', body })
};

// ─── Posts API ───────────────────────────────────────────────────────────────
const postsAPI = {
  getAll:  (params = {}) => apiFetch('/posts?' + new URLSearchParams(params)),
  getMy:   ()            => apiFetch('/posts/my'),
  getById: (id)          => apiFetch(`/posts/${id}`),
  create:  (body)        => apiFetch('/posts',     { method: 'POST',   body }),
  update:  (id, body)    => apiFetch(`/posts/${id}`, { method: 'PUT', body }),
  delete:  (id)          => apiFetch(`/posts/${id}`, { method: 'DELETE' }),
  like:    (id)          => apiFetch(`/posts/${id}/like`, { method: 'PUT' })
};

// ─── Comments API ────────────────────────────────────────────────────────────
const commentsAPI = {
  getByPost: (postId)        => apiFetch(`/comments/post/${postId}`),
  create:    (postId, body)  => apiFetch(`/comments/post/${postId}`, { method: 'POST', body }),
  update:    (id, body)      => apiFetch(`/comments/${id}`,          { method: 'PUT',  body }),
  delete:    (id)            => apiFetch(`/comments/${id}`,          { method: 'DELETE' }),
  like:      (id)            => apiFetch(`/comments/${id}/like`,     { method: 'PUT' })
};

// ─── Toast ────────────────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3100);
}

// ─── Avatar Helper ────────────────────────────────────────────────────────────
function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || '?';
}

function avatarHtml(username, size = '') {
  return `<div class="avatar ${size}" title="${username}">${getInitials(username)}</div>`;
}

// ─── Date Formatter ───────────────────────────────────────────────────────────
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60)   return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff/3600)}h ago`;
  if (diff < 604800)return `${Math.floor(diff/86400)}d ago`;
  return formatDate(dateStr);
}

// ─── Redirect helpers ─────────────────────────────────────────────────────────
function redirectTo(path) { window.location.href = path; }
function requireAuth() {
  if (!isLoggedIn()) { redirectTo('/login.html'); return false; }
  return true;
}

// ─── Render Navbar ────────────────────────────────────────────────────────────
function renderNavbar(activePage = '') {
  const user = getUser();
  const navEl = document.getElementById('navbar');
  if (!navEl) return;

  navEl.innerHTML = `
    <a href="/index.html" class="navbar-brand">
      <div class="logo-icon">✍️</div>
      Inkwell
    </a>
    <ul class="navbar-nav">
      <li><a href="/index.html"        class="nav-link ${activePage==='home'?'active':''}">Home</a></li>
      ${user ? `<li><a href="/create-post.html" class="nav-link ${activePage==='write'?'active':''}">✍ Write</a></li>` : ''}
      ${user ? `<li><a href="/profile.html"     class="nav-link ${activePage==='profile'?'active':''}">My Posts</a></li>` : ''}
    </ul>
    <div class="navbar-actions">
      ${user ? `
        <div class="dropdown" id="user-dropdown">
          <button class="btn btn-ghost" id="user-menu-btn" style="gap:0.5rem">
            ${avatarHtml(user.username, '')}
            <span style="font-size:0.85rem">${user.username}</span>
            <span>▾</span>
          </button>
          <div class="dropdown-menu" id="user-menu">
            <a href="/profile.html" class="dropdown-item">👤 My Profile</a>
            <a href="/create-post.html" class="dropdown-item">✍️ New Post</a>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item danger" id="logout-btn">🚪 Logout</button>
          </div>
        </div>` :
       `<a href="/login.html"    class="btn btn-ghost btn-sm">Login</a>
        <a href="/register.html" class="btn btn-primary btn-sm">Get Started</a>`
      }
    </div>
  `;

  // Dropdown toggle
  document.getElementById('user-menu-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('user-menu').classList.toggle('open');
  });
  document.addEventListener('click', () => document.getElementById('user-menu')?.classList.remove('open'));

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', () => {
    clearAuth();
    showToast('Logged out successfully', 'info');
    setTimeout(() => redirectTo('/index.html'), 500);
  });
}

// ─── Post Card HTML ───────────────────────────────────────────────────────────
function postCardHtml(post) {
  const user = getUser();
  const tags = (post.tags || []).slice(0, 3).map(t => `<span class="tag">#${t}</span>`).join('');
  const cover = post.coverImage
    ? `<img src="${post.coverImage}" class="post-card-cover" alt="cover" onerror="this.outerHTML='<div class=\\'post-card-cover\\'>📝</div>'">`
    : `<div class="post-card-cover">📝</div>`;

  return `
    <article class="card post-card fade-in">
      <a href="/post.html?id=${post._id}">${cover}</a>
      <div class="post-card-body">
        ${tags ? `<div class="post-tags">${tags}</div>` : ''}
        <a href="/post.html?id=${post._id}">
          <h2 class="post-title">${escapeHtml(post.title)}</h2>
        </a>
        <p class="post-excerpt">${escapeHtml(post.excerpt || '')}</p>
        <div class="post-meta">
          <div class="post-author">
            ${avatarHtml(post.author?.username || '?')}
            <div>
              <div class="author-name">${escapeHtml(post.author?.username || 'Unknown')}</div>
              <div class="post-date">${formatDate(post.createdAt)}</div>
            </div>
          </div>
          <div class="post-stats">
            <span class="stat"><span class="icon">💬</span>${post.commentCount || 0}</span>
            <span class="stat"><span class="icon">❤️</span>${post.likes?.length || 0}</span>
            <span class="stat"><span class="icon">👁</span>${post.views || 0}</span>
          </div>
        </div>
      </div>
    </article>`;
}

// ─── Escape HTML ───────────────────────────────────────────────────────────────
function escapeHtml(str = '') {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
