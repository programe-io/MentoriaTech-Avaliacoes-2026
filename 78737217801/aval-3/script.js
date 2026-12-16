// ===== Elementos da interface =====
const inputCep = document.getElementById("cep");
const botaoBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");
const mensagem = document.getElementById("mensagem");

// ===== Máscara de CEP: 00000-000 =====
inputCep.addEventListener("input", (e) => {
  let valor = e.target.value.replace(/\\D/g, "").slice(0, 8);
  if (valor.length > 5) valor = valor.slice(0, 5) + "-" + valor.slice(5);
  e.target.value = valor;
\});

// ===== Consulta à API ViaCEP =====
async function buscarCep(cep) {
  resultado.innerHTML = "";
  mensagem.textContent = "Carregando...";
  mensagem.style.color = "#2563eb";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/\${cep\}/json/`);

    if (!resposta.ok) throw new Error("Erro na conexão com a API.");

    const dados = await resposta.json();

    if (dados.erro) {
      mensagem.textContent = "CEP não encontrado.";
      mensagem.style.color = "#dc2626";
      return;
    \}

    mensagem.textContent = "";
    resultado.innerHTML = `
      <p><strong>Logradouro:</strong> \${dados.logradouro || "—"\}</p>
      <p><strong>Bairro:</strong> \${dados.bairro || "—"\}</p>
      <p><strong>Cidade:</strong> \${dados.localidade\}/\${dados.uf\}</p>
      <p><strong>DDD:</strong> \${dados.ddd\}</p>
    `;
  \} catch (erro) {
    mensagem.textContent = "Não foi possível consultar. Tente novamente.";
    mensagem.style.color = "#dc2626";
    console.error(erro);
  \}
\}

// ===== Validação e disparo =====
function executarBusca() {
  const cep = inputCep.value.replace(/\\D/g, "");

  if (cep.length !== 8) {
    mensagem.textContent = "Informe um CEP com 8 dígitos.";
    mensagem.style.color = "#dc2626";
    return;
  \}

  buscarCep(cep);
\}

botaoBuscar.addEventListener("click", executarBusca);
inputCep.addEventListener("keydown", (e) => {
  if (e.key === "Enter") executarBusca();
\});$0<section>
  <h2>Consulta de CEP</h2>
  <input id="cep" placeholder="00000-000" maxlength="9" />
  <button id="buscar">Buscar endereço</button>
  <p id="mensagem"></p>
  <div id="resultado"></div>
</section>$0