// Atalhos para selecionar elementos do DOM
export const \$ = (selector, scope = document) => scope.querySelector(selector);
export const \$\$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Delegação de eventos (funciona até para elementos criados depois)
export function on(eventType, selector, handler, target = document) {
  target.addEventListener(eventType, (event) => {
    const matched = event.target.closest(selector);
    if (matched && target.contains(matched)) {
      handler(event, matched);
    \}
  \});
\}

// Alternar tema (light/dark) salvando a preferência do usuário
const THEME_KEY = "app-theme";

export function applySavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  return theme;
\}

export function toggleTheme() {
  const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem(THEME_KEY, next);
  return next;
\}

// Notificação simples na tela sem depender de bibliotecas
export function notify(message, duration = 2600) {
  let box = \$("#toast-container");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast-container";
    Object.assign(box.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      zIndex: "9999",
    \});
    document.body.appendChild(box);
  \}

  const toast = document.createElement("div");
  toast.textContent = message;
  Object.assign(toast.style, {
    background: "#1e293b",
    color: "#f8fafc",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
    border: "1px solid rgba(148, 163, 184, 0.25)",
  \});

  box.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
\}

// Wrapper simples para fetch com tratamento de erro HTTP e timeout
export async function requestJSON(url, options = {\}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      headers: { "Content-Type": "application/json", ...(options.headers || {\}) \},
      ...options,
      signal: controller.signal,
    \});

    if (!response.ok) {
      throw new Error(`Erro HTTP \${response.status\}`);
    \}

    return await response.json();
  \} finally {
    clearTimeout(timer);
  \}
\}

// Inicialização padrão quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
\});$0