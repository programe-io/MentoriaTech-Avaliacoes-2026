const STORAGE_KEY = "tasks_v1";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentFilter = "all";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function render() {
  const filtered = tasks.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  list.innerHTML = filtered
    .map(
      (t) => `
      <li data-id="${t.id}">
        <span class="${t.completed ? "done" : ""}">${escapeHtml(t.text)}</span>
        <div>
          <button type="button" class="toggle">${t.completed ? "Reabrir" : "Concluir"}</button>
          <button type="button" class="delete">Excluir</button>
        </div>
      </li>`
    )
    .join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: crypto.randomUUID(), text, completed: false });
  input.value = "";
  saveAndRender();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.classList.contains("toggle")) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    saveAndRender();
  } else if (e.target.classList.contains("delete")) {
    tasks = tasks.filter((t) => t.id !== id);
    saveAndRender();
  }
});

document.querySelector(".filters").addEventListener("click", (e) => {
  const filter = e.target.dataset.filter;
  if (!filter) return;
  currentFilter = filter;
  render();
});

render();