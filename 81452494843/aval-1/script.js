/* ============================================
   main.js — Funções úteis prontas para usar
   Ligue com: <script src="main.js" defer></script>
   ============================================ */

/* ---------- 1. Validar formulário de contato ---------- */
const formulario = document.querySelector("#form-contato");

formulario?.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede o recarregamento da página

  const nome = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim();

  if (nome.length < 3) {
    alert("Nome deve ter pelo menos 3 caracteres.");
    return;
  \}

  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+\$/.test(email)) {
    alert("Digite um e-mail válido.");
    return;
  \}

  alert(`Obrigado, \${nome\}! Mensagem enviada.`);
  formulario.reset();
\});

/* ---------- 2. Alternar tema claro / escuro ---------- */
const botaoTema = document.querySelector("#botao-tema");

botaoTema?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const escuro = document.body.classList.contains("dark");
  botaoTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";

  // salva a preferência no navegador
  localStorage.setItem("tema", escuro ? "escuro" : "claro");
\});

// restaura o tema salvo ao carregar a página
if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("dark");
\}

/* ---------- 3. Relógio em tempo real ---------- */
const relogio = document.querySelector("#relogio");

function atualizarRelogio() {
  const agora = new Date();
  relogio.textContent = agora.toLocaleTimeString("pt-BR");
\}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

/* ---------- 4. Contador de caracteres em textarea ---------- */
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

mensagem?.addEventListener("input", () => {
  contador.textContent = `\${mensagem.value.length\} / 500`;
  contador.style.color = mensagem.value.length > 500 ? "red" : "inherit";
\});

/* ---------- 5. Lista de tarefas (To-do) ---------- */
const entradaTarefa = document.querySelector("#nova-tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");

document.querySelector("#adicionar")?.addEventListener("click", () => {
  const texto = entradaTarefa.value.trim();
  if (!texto) return;

  const item = document.createElement("li");
  item.textContent = texto;

  // risca a tarefa ao clicar
  item.addEventListener("click", () => {
    item.classList.toggle("concluida");
  \});

  // botão para remover
  const remover = document.createElement("button");
  remover.textContent = "✕";
  remover.addEventListener("click", () => item.remove());

  item.appendChild(remover);
  listaTarefas.appendChild(item);
  entradaTarefa.value = "";
\});

/* ---------- 6. Buscar dados de uma API pública ---------- */
async function buscarUsuario() {
  try {
    const resposta = await fetch("https://api.github.com/users/octocat");
    const dados = await resposta.json();
    console.log(dados.name, dados.public_repos);
  \} catch (erro) {
    console.error("Erro na requisição:", erro);
  \}
\}

buscarUsuario();$0