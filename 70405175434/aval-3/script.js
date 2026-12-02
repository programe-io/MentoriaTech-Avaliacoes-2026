const botoesAba = document.querySelectorAll(".btn-aba");
const paineis = document.querySelectorAll(".painel");
const formAnamnese = document.getElementById("form-anamnese");
const formRh = document.getElementById("form-rh");
const listaRegistros = document.getElementById("lista-registros");

let registros = [];

// Alternância entre as abas (Anamnese e RH)
botoesAba.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesAba.forEach((b) => b.classList.remove("ativo"));
    paineis.forEach((p) => p.classList.remove("ativo"));

    botao.classList.add("ativo");
    document.getElementById(botao.dataset.alvo).classList.add("ativo");
  \});
\});

// Envio da Ficha de Anamnese
formAnamnese.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("ana-nome").value.trim();
  const idade = document.getElementById("ana-idade").value;
  const queixa = document.getElementById("ana-queixa").value.trim();
  const obs = document.getElementById("ana-obs").value.trim();

  const checkboxes = document.querySelectorAll('input[name="condicao"]:checked');
  const condicoes = Array.from(checkboxes).map((cb) => cb.value);

  registros.unshift({
    id: Date.now(),
    tipo: "anamnese",
    nome,
    idade,
    queixa,
    condicoes: condicoes.length > 0 ? condicoes.join(", ") : "Nenhuma informada",
    obs: obs || "Sem observações"
  \});

  formAnamnese.reset();
  renderizarRegistros();
\});

// Envio da Ficha de RH
formRh.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("rh-nome").value.trim();
  const cpf = document.getElementById("rh-cpf").value.trim();
  const cargo = document.getElementById("rh-cargo").value.trim();
  const depto = document.getElementById("rh-depto").value;
  const admissao = document.getElementById("rh-admissao").value;
  const salario = Number(document.getElementById("rh-salario").value);

  registros.unshift({
    id: Date.now(),
    tipo: "rh",
    nome,
    cpf,
    cargo,
    depto,
    admissao: admissao.split("-").reverse().join("/"),
    salario: salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" \})
  \});

  formRh.reset();
  renderizarRegistros();
\});

// Renderiza todas as fichas salvas na tela
function renderizarRegistros() {
  if (registros.length === 0) {
    listaRegistros.innerHTML = '<p class="vazio">Nenhuma ficha cadastrada ainda.</p>';
    return;
  \}

  listaRegistros.innerHTML = "";

  registros.forEach((item) => {
    const div = document.createElement("div");

    if (item.tipo === "anamnese") {
      div.className = "registro-card tipo-anamnese";
      div.innerHTML = `
        <div class="registro-info">
          <span class="tag tag-anamnese">Ficha de Anamnese</span>
          <h3>\${item.nome\} (\${item.idade\} anos)</h3>
          <p><strong>Queixa Principal:</strong> \${item.queixa\}</p>
          <p><strong>Condições:</strong> \${item.condicoes\}</p>
          <p><strong>Observações:</strong> \${item.obs\}</p>
        </div>
        <button class="btn-remover" onclick="removerRegistro(\${item.id\})">Excluir</button>
      `;
    \} else {
      div.className = "registro-card tipo-rh";
      div.innerHTML = `
        <div class="registro-info">
          <span class="tag tag-rh">Ficha de RH</span>
          <h3>\${item.nome\} — CPF: \${item.cpf\}</h3>
          <p><strong>Cargo:</strong> \${item.cargo\} | <strong>Depto:</strong> \${item.depto\}</p>
          <p><strong>Admissão:</strong> \${item.admissao\} | <strong>Salário:</strong> \${item.salario\}</p>
        </div>
        <button class="btn-remover" onclick="removerRegistro(\${item.id\})">Excluir</button>
      `;
    \}

    listaRegistros.appendChild(div);
  \});
\}

// Exclui uma ficha da lista
function removerRegistro(id) {
  registros = registros.filter((r) => r.id !== id);
  renderizarRegistros();$0