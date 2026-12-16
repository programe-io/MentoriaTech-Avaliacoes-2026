// ===== Estado e referências =====
const input = document.getElementById("novaTarefa");
const lista = document.getElementById("listaTarefas");
const contador = document.getElementById("contador");
const filtros = document.querySelectorAll(".filtro button");

let tarefas = JSON.parse(localStorage.getItem("tarefas") ?? "[]");

// ===== Persistência =====
function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
\}

// ===== Renderização =====
function renderizar(filtro = "todas") {
  lista.innerHTML = "";

  tarefas
    .filter((t) =>
      filtro === "ativas" ? !t.concluida :
      filtro === "concluidas" ? t.concluida : true
    )
    .forEach((tarefa) => {
      const li = document.createElement("li");
      li.className = "tarefa" + (tarefa.concluida ? " concluida" : "");

      li.innerHTML = `
        <input type="checkbox" \${tarefa.concluida ? "checked" : ""\} />
        <span>\${tarefa.texto\}</span>
        <button class="excluir">✕</button>
      `;

      // Marcar / desmarcar
      li.querySelector("input").addEventListener("change", () => {
        tarefa.concluida = !tarefa.concluida;
        salvar();
        renderizar(filtro);
      \});

      // Excluir
      li.querySelector(".excluir").addEventListener("click", () => {
        tarefas = tarefas.filter((t) => t.id !== tarefa.id);
        salvar();
        renderizar(filtro);
      \});

      lista.appendChild(li);
    \});

    const restantes = tarefas.filter((t) => !t.concluida).length;
    contador.textContent = `\${restantes\} tarefa(s) pendente(s)`;
\}

// ===== Adicionar tarefa =====
function adicionarTarefa() {
  const texto = input.value.trim();
  if (!texto) return;

  tarefas.push({
    id: Date.now(),
    texto,
    concluida: false,
  \});

  input.value = "";
  salvar();
  renderizar();
\}

document.getElementById("adicionar").addEventListener("click", adicionarTarefa);
input.addEventListener("keydown", (e) => e.key === "Enter" && adicionarTarefa());

// ===== Filtros =====
filtros.forEach((botao) =>
  botao.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    renderizar(botao.dataset.filtro);
  \})
);

// Inicializa
renderizar();$0<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cronômetro Pomodoro</title>
  <style>
    :root {
      --fundo: #f5f7fa;
      --cartao: #ffffff;
      --texto: #1f2937;
      --destaque: #1d4ed8;
      --suave: #6b7280;
    \}
    .escuro {
      --fundo: #111827;
      --cartao: #1f2937;
      --texto: #f9fafb;
      --destaque: #60a5fa;
      --suave: #9ca3af;
    \}
    * { margin: 0; padding: 0; box-sizing: border-box; \}
    body {
      font-family: Arial, sans-serif;
      background: var(--fundo);
      color: var(--texto);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.3s, color 0.3s;
    \}
    .cartao {
      background: var(--cartao);
      padding: 2.5rem 3rem;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,.15);
      text-align: center;
      width: 100%;
      max-width: 380px;
    \}
    h1 { font-size: 1.3rem; margin-bottom: .4rem; \}
    #data { color: var(--suave); font-size: .85rem; margin-bottom: 1.5rem; \}
    #tempo {
      font-size: 3.5rem;
      font-weight: bold;
      font-variant-numeric: tabular-nums;
      margin-bottom: 1.5rem;
      color: var(--destaque);
    \}
    .botoes { display: flex; gap: .8rem; justify-content: center; \}
    button {
      padding: .7rem 1.3rem;
      border: none;
      border-radius: 8px;
      font-size: .95rem;
      cursor: pointer;
      transition: opacity .2s, transform .1s;
    \}
    button:active { transform: scale(.96); \}
    #iniciar { background: var(--destaque); color: #fff; \}
    #pausar { background: #f59e0b; color: #fff; \}
    #reset { background: #e5e7eb; color: var(--texto); \}
    #tema {
      margin-top: 1.5rem;
      background: transparent;
      color: var(--suave);
      border: 1px solid var(--suave);
    \}
  </style>
</head>
<body>
  <div class="cartao">
    <h1>⏱ Modo Foco</h1>
    <p id="data"></p>
    <div id="tempo">25:00</div>
    <div class="botoes">
      <button id="iniciar">Iniciar</button>
      <button id="pausar">Pausar</button>
      <button id="reset">Reset</button>
    </div>
    <button id="tema">🌙 Modo escuro</button>
  </div>

  <script>
    // ===== Estado do cronômetro =====
    const TEMPO_INICIAL = 25 * 60; // 25 minutos em segundos
    let segundosRestantes = TEMPO_INICIAL;
    let intervalo = null;

    const tempoEl = document.getElementById("tempo");
    const dataEl = document.getElementById("data");

    // ===== Exibir data atual =====
    dataEl.textContent = new Intl.DateTimeFormat("pt-BR", {
      weekday: "long", day: "numeric", month: "long"
    \}).format(new Date());

    // ===== Formatador: 25:00 =====
    function formatar(segundos) {
      const min = String(Math.floor(segundos / 60)).padStart(2, "0");
      const seg = String(segundos % 60).padStart(2, "0");
      return `\${min\}:\${seg\}`;
    \}

    function atualizarTela() {
      tempoEl.textContent = formatar(segundosRestantes);
    \}

    // ===== Controles =====
    function iniciar() {
      if (intervalo) return; // evita múltiplos timers
      intervalo = setInterval(() => {
        if (segundosRestantes <= 0) {
          parar();
          alert("Tempo concluído! Hora de descansar. ☕");
          return;
        \}
        segundosRestantes--;
        atualizarTela();
      \}, 1000);
    \}

    function parar() {
      clearInterval(intervalo);
      intervalo = null;
    \}

    function resetar() {
      parar();
      segundosRestantes = TEMPO_INICIAL;
      atualizarTela();
    \}

    document.getElementById("iniciar").addEventListener("click", iniciar);
    document.getElementById("pausar").addEventListener("click", parar);
    document.getElementById("reset").addEventListener("click", resetar);

    // ===== Alternar tema claro/escuro =====
    document.getElementById("tema").addEventListener("click", (e) => {
      document.body.classList.toggle("escuro");
      e.target.textContent = document.body.classList.contains("escuro")
        ? "☀️ Modo claro"
        : "🌙 Modo escuro";
    \});

    atualizarTela();
  </script>
</body>
</html>$0