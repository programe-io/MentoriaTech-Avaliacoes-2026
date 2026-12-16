// Função para mostrar saudação
function mostrarSaudacao() {
    const nome = document.getElementById('nome').value;
    const resposta = document.getElementById('resposta');

    if (nome === '') {
        resposta.textContent = 'Por favor, digite seu nome!';
        resposta.style.color = '#dc2626';
    \} else {
        resposta.textContent = `Olá, \${nome\}! Seja bem-vindo! 😊`;
        resposta.style.color = '#16a34a';
    \}
\}

// Função para limpar o campo
function limparCampo() {
    document.getElementById('nome').value = '';
    document.getElementById('resposta').textContent = '';
\}$0// Debounce: atrasa a execução da função (útil em buscas, resize, etc.)
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  \};
\}

// Valida e-mail
export function isValidEmail(email) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+\$/.test(email);
\}

// Formata data no padrão pt-BR: 16/12/2026
export function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("pt-BR").format(date);
\}

// Deep clone de objetos/arrays simples
export function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
\}

// Agrupa um array por uma chave
export function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const group = item[key];
    (acc[group] ??= []).push(item);
    return acc;
  \}, {\});
\}
Exemplo de uso em uma página web
html
Preview
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Exemplo JS</title>
</head>
<body>
  <input id="email" type="email" placeholder="Seu e-mail" />
  <button id="enviar">Enviar</button>
  <p id="mensagem"></p>

  <script type="module">
    import { isValidEmail, formatDate \} from "./utils.js";

    const emailInput = document.querySelector("#email");
    const mensagem = document.querySelector("#mensagem");

    document.querySelector("#enviar").addEventListener("click", () => {
      if (!isValidEmail(emailInput.value.trim())) {
        mensagem.textContent = "E-mail inválido!";
        mensagem.style.color = "red";
        return;
      \}
      mensagem.textContent = `Cadastro realizado em \${formatDate()\}.`;
      mensagem.style.color = "green";
    \});
  </script>
</body>
</html>$0