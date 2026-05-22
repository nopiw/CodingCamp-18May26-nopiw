/* ============================================================
   Life Dashboard — app.js
   Sections:
     1. Greeting & Clock
     2. Focus Timer
     3. To-Do List
     4. Quick Links
     5. Theme Toggle
     6. Custom Name
   ============================================================ */

'use strict';

/* ── 1. GREETING & CLOCK ─────────────────────────────────── */

const greetingEl = document.getElementById('greeting');
const datetimeEl = document.getElementById('datetime');

const NAME_KEY = 'dashboard_name';

const GREETINGS = [
  { range: [5,  11], text: 'Good morning' },
  { range: [12, 16], text: 'Good afternoon' },
  { range: [17, 20], text: 'Good evening' },
  { range: [21, 23], text: 'Good night' },
  { range: [0,   4], text: 'Burning the midnight oil' },
];

function getGreeting(hour) {
  for (const g of GREETINGS) {
    const [start, end] = g.range;
    if (hour >= start && hour <= end) return g.text;
  }
  return 'Hello';
}

function updateClock() {
  const now  = new Date();
  const hour = now.getHours();
  const name = localStorage.getItem(NAME_KEY);
  const suffix = name ? `, ${name}` : '';

  greetingEl.textContent = getGreeting(hour) + suffix + '!';

  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString(undefined, {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  datetimeEl.textContent = `${dateStr} · ${timeStr}`;
}

updateClock();
setInterval(updateClock, 1000);


/* ── 2. FOCUS TIMER ──────────────────────────────────────── */

const TIMER_DURATION = 25 * 60; // seconds

const timerDisplay = document.getElementById('timer-display');
const timerLabel   = document.getElementById('timer-label');
const btnStart     = document.getElementById('btn-start');
const btnStop      = document.getElementById('btn-stop');
const btnReset     = document.getElementById('btn-reset');

let timerInterval  = null;
let timeRemaining  = TIMER_DURATION;
let timerRunning   = false;

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(timeRemaining);
  timerDisplay.classList.toggle('running',  timerRunning && timeRemaining > 0);
  timerDisplay.classList.toggle('finished', timeRemaining === 0);
}

function startTimer() {
  if (timerRunning || timeRemaining === 0) return;
  timerRunning = true;
  timerLabel.textContent = 'Stay focused…';
  renderTimer();

  timerInterval = setInterval(() => {
    timeRemaining--;
    renderTimer();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      timerLabel.textContent = '🎉 Session complete! Take a break.';
    }
  }, 1000);
}

function stopTimer() {
  if (!timerRunning) return;
  clearInterval(timerInterval);
  timerRunning = false;
  timerLabel.textContent = 'Paused.';
  renderTimer();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning  = false;
  timeRemaining = TIMER_DURATION;
  timerLabel.textContent = 'Ready to focus?';
  renderTimer();
}

btnStart.addEventListener('click', startTimer);
btnStop.addEventListener('click',  stopTimer);
btnReset.addEventListener('click', resetTimer);

renderTimer();


/* ── 3. TO-DO LIST ───────────────────────────────────────── */

const TODO_KEY    = 'dashboard_todos';
const todoInput   = document.getElementById('todo-input');
const btnAddTodo  = document.getElementById('btn-add-todo');
const todoListEl  = document.getElementById('todo-list');
const todoEmpty   = document.getElementById('todo-empty');
const todoSort    = document.getElementById('todo-sort');
const editModal   = document.getElementById('edit-modal');
const editInput   = document.getElementById('edit-input');
const btnEditSave = document.getElementById('btn-edit-save');
const btnEditCancel = document.getElementById('btn-edit-cancel');

let todos = [];
let editingId = null;

function loadTodos() {
  try {
    todos = JSON.parse(localStorage.getItem(TODO_KEY)) || [];
  } catch {
    todos = [];
  }
}

function saveTodos() {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function getSortedTodos() {
  const order = todoSort.value;
  const copy = [...todos];
  if (order === 'az') {
    copy.sort((a, b) => a.text.localeCompare(b.text));
  } else if (order === 'done-last') {
    copy.sort((a, b) => Number(a.done) - Number(b.done));
  }
  return copy;
}

function renderTodos() {
  todoListEl.innerHTML = '';
  todoEmpty.classList.toggle('hidden', todos.length > 0);

  getSortedTodos().forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type    = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.setAttribute('aria-label', 'Mark task complete');
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className   = 'task-text';
    span.textContent = todo.text;

    const actions = document.createElement('div');
    actions.className = 'item-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn-icon';
    editBtn.title     = 'Edit task';
    editBtn.textContent = '✏️';
    editBtn.setAttribute('aria-label', 'Edit task');
    editBtn.addEventListener('click', () => openEditModal(todo.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-danger';
    deleteBtn.title     = 'Delete task';
    deleteBtn.textContent = '🗑';
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);
    todoListEl.appendChild(li);
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ id: generateId(), text, done: false });
  saveTodos();
  renderTodos();
  todoInput.value = '';
  todoInput.focus();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodos();
}

function openEditModal(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;
  editingId = id;
  editInput.value = todo.text;
  editModal.classList.remove('hidden');
  editInput.focus();
}

function closeEditModal() {
  editingId = null;
  editModal.classList.add('hidden');
}

function saveEdit() {
  const text = editInput.value.trim();
  if (!text || !editingId) return;
  const todo = todos.find(t => t.id === editingId);
  if (todo) {
    todo.text = text;
    saveTodos();
    renderTodos();
  }
  closeEditModal();
}

btnAddTodo.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });
todoSort.addEventListener('change', renderTodos);
btnEditSave.addEventListener('click', saveEdit);
btnEditCancel.addEventListener('click', closeEditModal);
editInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') saveEdit();
  if (e.key === 'Escape') closeEditModal();
});
editModal.addEventListener('click', e => {
  if (e.target === editModal) closeEditModal();
});

loadTodos();
renderTodos();


/* ── 4. QUICK LINKS ──────────────────────────────────────── */

const LINKS_KEY      = 'dashboard_links';
const linkNameInput  = document.getElementById('link-name-input');
const linkUrlInput   = document.getElementById('link-url-input');
const btnAddLink     = document.getElementById('btn-add-link');
const linksGrid      = document.getElementById('links-grid');
const linksEmpty     = document.getElementById('links-empty');

let links = [];

function loadLinks() {
  try {
    links = JSON.parse(localStorage.getItem(LINKS_KEY)) || [];
  } catch {
    links = [];
  }
}

function saveLinks() {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

function normalizeUrl(url) {
  if (!url) return '';
  if (!/^https?:\/\//i.test(url)) return 'https://' + url;
  return url;
}

function renderLinks() {
  linksGrid.innerHTML = '';
  linksEmpty.classList.toggle('hidden', links.length > 0);

  links.forEach(link => {
    const chip = document.createElement('div');
    chip.className = 'link-chip';

    const a = document.createElement('a');
    a.href   = link.url;
    a.target = '_blank';
    a.rel    = 'noopener noreferrer';
    a.textContent = link.name;

    const removeBtn = document.createElement('button');
    removeBtn.className   = 'btn-remove-link';
    removeBtn.title       = 'Remove link';
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove ${link.name}`);
    removeBtn.addEventListener('click', () => removeLink(link.id));

    chip.appendChild(a);
    chip.appendChild(removeBtn);
    linksGrid.appendChild(chip);
  });
}

function addLink() {
  const name = linkNameInput.value.trim();
  const url  = normalizeUrl(linkUrlInput.value.trim());

  if (!name || !url) {
    if (!name) linkNameInput.focus();
    else linkUrlInput.focus();
    return;
  }

  links.push({ id: generateId(), name, url });
  saveLinks();
  renderLinks();
  linkNameInput.value = '';
  linkUrlInput.value  = '';
  linkNameInput.focus();
}

function removeLink(id) {
  links = links.filter(l => l.id !== id);
  saveLinks();
  renderLinks();
}

btnAddLink.addEventListener('click', addLink);
linkUrlInput.addEventListener('keydown', e => { if (e.key === 'Enter') addLink(); });
linkNameInput.addEventListener('keydown', e => { if (e.key === 'Enter') addLink(); });

loadLinks();
renderLinks();


/* ── 5. THEME TOGGLE ─────────────────────────────────────── */

const THEME_KEY       = 'dashboard_theme';
const btnThemeToggle  = document.getElementById('btn-theme-toggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  btnThemeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
  btnThemeToggle.setAttribute('aria-label',
    theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
  );
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  applyTheme(saved || preferred);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

btnThemeToggle.addEventListener('click', toggleTheme);

initTheme();


/* ── 6. CUSTOM NAME ──────────────────────────────────────── */

const btnEditName    = document.getElementById('btn-edit-name');
const nameEditRow    = document.getElementById('name-edit-row');
const nameInput      = document.getElementById('name-input');
const btnSaveName    = document.getElementById('btn-save-name');
const btnCancelName  = document.getElementById('btn-cancel-name');

function openNameEdit() {
  nameInput.value = localStorage.getItem(NAME_KEY) || '';
  nameEditRow.classList.remove('hidden');
  nameInput.focus();
  nameInput.select();
}

function closeNameEdit() {
  nameEditRow.classList.add('hidden');
}

function saveName() {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem(NAME_KEY, name);
  } else {
    localStorage.removeItem(NAME_KEY);
  }
  updateClock();
  closeNameEdit();
}

btnEditName.addEventListener('click', openNameEdit);
btnSaveName.addEventListener('click', saveName);
btnCancelName.addEventListener('click', closeNameEdit);
nameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') saveName();
  if (e.key === 'Escape') closeNameEdit();
});
