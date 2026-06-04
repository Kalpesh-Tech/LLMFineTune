/* ============================================================
   NEURAL — AI Fine-Tuning Platform
   script.js — Validation, Interactions & State
   ============================================================ */

'use strict';

/* ── Ripple effect on buttons ──────────────────────────────── */
function addRipple(btn) {
  btn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();
    circle.style.cssText = `
      width: ${diameter}px; height: ${diameter}px;
      left: ${e.clientX - rect.left - radius}px;
      top: ${e.clientY - rect.top - radius}px;
    `;
    circle.classList.add('ripple');
    const existing = btn.querySelector('.ripple');
    if (existing) existing.remove();
    btn.appendChild(circle);
  });
}

/* ── Show / hide inline error ──────────────────────────────── */
function showError(input, msg) {
  input.classList.add('error');
  const errEl = input.closest('.form-group').querySelector('.field-error');
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.add('visible');
  }
}
function clearError(input) {
  input.classList.remove('error');
  const errEl = input.closest('.form-group').querySelector('.field-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.remove('visible');
  }
}

/* ── Validation helpers ────────────────────────────────────── */
const rules = {
  username:  (v) => v.length >= 4    ? null : 'Username must be at least 4 characters.',
  fullName:  (v) => v.trim().length  ? null : 'Full name is required.',
  email:     (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Enter a valid email address.',
  password:  (v) => {
    if (v.length < 8)          return 'Password must be at least 8 characters.';
    if (!/[A-Z]/.test(v))      return 'Must contain at least one uppercase letter.';
    if (!/[a-z]/.test(v))      return 'Must contain at least one lowercase letter.';
    if (!/[0-9]/.test(v))      return 'Must contain at least one number.';
    return null;
  },
};

function validate(input, ruleName) {
  const err = rules[ruleName] ? rules[ruleName](input.value) : null;
  if (err) { showError(input, err); return false; }
  clearError(input);
  return true;
}

/* ── Password strength meter ───────────────────────────────── */
function updateStrength(value, barsEl, labelEl) {
  if (!barsEl || !labelEl) return;
  let score = 0;
  if (value.length >= 8)         score++;
  if (value.length >= 12)        score++;
  if (/[A-Z]/.test(value))       score++;
  if (/[0-9]/.test(value))       score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  const levels = [
    { label: '',        color: 'rgba(255,255,255,0.08)' },
    { label: 'Weak',    color: '#F87171' },
    { label: 'Fair',    color: '#FBBF24' },
    { label: 'Good',    color: '#60A5FA' },
    { label: 'Strong',  color: '#34D399' },
    { label: 'Max',     color: '#34D399' },
  ];

  const bars = barsEl.querySelectorAll('.pwd-bar');
  const lvl = levels[score];
  bars.forEach((bar, i) => {
    bar.style.background = i < score ? lvl.color : 'rgba(255,255,255,0.08)';
  });
  labelEl.textContent  = lvl.label;
  labelEl.style.color  = lvl.color;
}

/* ── Toggle password visibility ────────────────────────────── */
function initPwdToggles() {
  document.querySelectorAll('.pwd-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.input-wrap').querySelector('.form-input');
      const isText = input.type === 'text';
      input.type = isText ? 'password' : 'text';
      btn.querySelector('.eye-open').classList.toggle('hidden', !isText);
      btn.querySelector('.eye-closed').classList.toggle('hidden', isText);
    });
  });
}

/* ── Animated loading state for button ─────────────────────── */
function setLoading(btn, loading) {
  const textEl = btn.querySelector('.btn-text');
  const loaderEl = btn.querySelector('.btn-loader');
  if (!textEl) return;
  if (loading) {
    btn.disabled = true;
    if (loaderEl) loaderEl.style.display = 'inline-block';
    textEl.style.opacity = '0.6';
  } else {
    btn.disabled = false;
    if (loaderEl) loaderEl.style.display = 'none';
    textEl.style.opacity = '1';
  }
}

/* ── Toast notification ─────────────────────────────────────── */
function showToast(msg, icon = '✓') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon">${icon}</span>${msg}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ── LOGIN FORM ──────────────────────────────────────────────── */
function initLogin() {
  const form     = document.getElementById('loginForm');
  if (!form) return;

  const uInput   = document.getElementById('username');
  const pInput   = document.getElementById('password');
  const submitBtn = form.querySelector('.btn-primary');

  addRipple(submitBtn);
  initPwdToggles();

  /* Live validation */
  uInput.addEventListener('blur', () => validate(uInput, 'username'));
  pInput.addEventListener('blur', () => validate(pInput, 'password'));
  uInput.addEventListener('input', () => uInput.classList.contains('error') && validate(uInput, 'username'));
  pInput.addEventListener('input', () => pInput.classList.contains('error') && validate(pInput, 'password'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = validate(uInput, 'username') & validate(pInput, 'password');
    if (!ok) return;

    setLoading(submitBtn, true);
    setTimeout(() => {
      showToast('Logging you in…', '🚀');
      setTimeout(() => { window.location.href = 'home.html'; }, 800);
    }, 1000);
  });
}

/* ── SIGNUP FORM ─────────────────────────────────────────────── */
function initSignup() {
  const form     = document.getElementById('signupForm');
  if (!form) return;

  const fnInput  = document.getElementById('fullname');
  const uInput   = document.getElementById('username');
  const eInput   = document.getElementById('email');
  const pInput   = document.getElementById('password');
  const cpInput  = document.getElementById('confirm');
  const submitBtn = form.querySelector('.btn-primary');
  const barsEl   = document.querySelector('.pwd-strength-bars');
  const labelEl  = document.querySelector('.pwd-strength-label');

  addRipple(submitBtn);
  initPwdToggles();

  /* Password strength */
  if (pInput) {
    pInput.addEventListener('input', () => {
      updateStrength(pInput.value, barsEl, labelEl);
      if (pInput.classList.contains('error')) validate(pInput, 'password');
    });
  }

  /* Confirm password rule */
  const confirmMatch = (v) => v === pInput.value ? null : 'Passwords do not match.';

  /* Live validation */
  fnInput.addEventListener('blur', () => validate(fnInput, 'fullName'));
  uInput.addEventListener('blur',  () => validate(uInput, 'username'));
  eInput.addEventListener('blur',  () => validate(eInput, 'email'));
  pInput.addEventListener('blur',  () => validate(pInput, 'password'));
  cpInput.addEventListener('blur', () => {
    const err = confirmMatch(cpInput.value);
    if (err) showError(cpInput, err); else clearError(cpInput);
  });

  fnInput.addEventListener('input', () => fnInput.classList.contains('error') && validate(fnInput, 'fullName'));
  uInput.addEventListener('input',  () => uInput.classList.contains('error')  && validate(uInput, 'username'));
  eInput.addEventListener('input',  () => eInput.classList.contains('error')  && validate(eInput, 'email'));
  cpInput.addEventListener('input', () => {
    if (cpInput.classList.contains('error')) {
      const err = confirmMatch(cpInput.value);
      if (err) showError(cpInput, err); else clearError(cpInput);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const confirmErr = confirmMatch(cpInput.value);
    if (confirmErr) showError(cpInput, confirmErr);

    const ok =
      validate(fnInput, 'fullName') &
      validate(uInput,  'username') &
      validate(eInput,  'email')    &
      validate(pInput,  'password') &
      !confirmErr;

    if (!ok) return;

    setLoading(submitBtn, true);
    setTimeout(() => {
      showToast('Account created successfully!', '🎉');
      setTimeout(() => { window.location.href = 'login.html'; }, 1800);
    }, 1200);
  });
}

/* ── HOME ────────────────────────────────────────────────────── */
function initHome() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    addRipple(logoutBtn);
    logoutBtn.addEventListener('click', () => {
      showToast('Signing out…', '👋');
      setTimeout(() => { window.location.href = 'login.html'; }, 900);
    });
  }

  /* Counter animation for stats */
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    let current  = 0;
    const step   = Math.ceil(target / 60);
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 22);
  });
}

/* ── Bootstrap ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  initSignup();
  initHome();
});
