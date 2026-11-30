// Registros iniciais de exemplo
const registrosIniciais = [
  {
    id: 1,
    nome: "Carlos Eduardo Lima",
    nascimento: "1985-04-12",
    tipoSanguineo: "O+",
    alergias: "Dipirona",
    medicamentos: "Losartana 50mg",
    condicoes: ["Hipertensão"],
    queixa: "Relata cefaleia leve nos últimos 2 dias e cansaço ao realizar esforço físico.",
    dataRegistro: "30/11/2026"
  },
  {
    id: 2,
    nome: "Ana Beatriz Souza",
    nascimento: "1998-09-23",
    tipoSanguineo: "A-",
    alergias: "",
    medicamentos: "",
    condicoes: ["Asma/Bronquite"],
    queixa: "Consulta de rotina para renovação de receita preventiva e avaliação respiratória.",
    dataRegistro: "30/11/2026"
  }
];

let pacientes = JSON.parse(localStorage.getItem("fichasAnamnese")) || registrosIniciais;

const form = document.getElementById("form-anamnese");
const listaPacientes = document.getElementById("lista-pacientes");
const campoBusca = document.getElementById("busca");

// Salvar no navegador e atualizar tela
function salvarERenderizar() {
  localStorage.setItem("fichasAnamnese", JSON.stringify(pacientes));
  renderizarFichas(campoBusca.value);
  atualizarResumo();
}

// Calcular idade a partir da data de nascimento
function calcularIdade(dataNasc) {
  if (!dataNasc) return "";
  const hoje = new Date();
  const nasc = new Date(dataNasc + "T00:00:00");
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const mes = hoje.getMonth() - nasc.getMonth();
  if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) {
    idade--;
  }
  return `${idade} anos`;
}

// Atualizar indicadores do topo
function atualizarResumo() {
  const total = pacientes.length;
  const comAlergia = pacientes.filter(p => p.alergias.trim() !== "").length;
  const medicados = pacientes.filter(p => p.medicamentos.trim() !== "").length;

  document.getElementById("total-pacientes").textContent = total;
  document.getElementById("total-alergias").textContent = comAlergia;
  document.getElementById("total-medicados").textContent = medicados;
}

// Desenhar cards de anamnese na tela
function renderizarFichas(filtro = "") {
  listaPacientes.innerHTML = "";
  const termo = filtro.toLowerCase();

  const filtrados = pacientes.filter(p =>
    p.nome.toLowerCase().includes(termo) ||
    p.alergias.toLowerCase().includes(termo) ||
    p.queixa.toLowerCase().includes(termo)
  );

  if (filtrados.length === 0) {
    listaPacientes.innerHTML = '<p class="vazio">Nenhum prontuário encontrado.</p>';
    return;
  }

  filtrados.forEach(p => {
    const card = document.createElement("div");
    card.className = "ficha-card";

    const tagsHTML = p.condicoes.length > 0
      ? p.condicoes.map(c => `<span class="tag">${c}</span>`).join("")
      : '<span class="ficha-sub">Sem condições pré-existentes</span>';

    card.innerHTML = `
      <div>
        <div class="ficha-header">
          <div>
            <h3>${p.nome}</h3>
            <span class="ficha-sub">Idade: ${calcularIdade(p.nascimento)}</span>
          </div>
          <span class="sangue-badge">${p.tipoSanguineo}</span>
        </div>

        <div class="ficha-corpo">
          <p><strong>Alergias:</strong> ${p.alergias ? `<span class="alerta-texto">⚠️ ${p.alergias}</span>` : "Nenhuma relatada"}</p>
          <p><strong>Medicação Contínua:</strong> ${p.medicamentos || "Não faz uso"}</p>
          <div class="tags-condicoes">${tagsHTML}</div>
          <p><strong>Queixa / Obs:</strong> ${p.queixa}</p>
        </div>
      </div>

      <div class="ficha-rodape">
        <span>Registrado em: ${p.dataRegistro}</span>
        <button class="btn-excluir" onclick="excluirFicha(${p.id})">Excluir</button>
      </div>
    `;

    listaPacientes.appendChild(card);
  });
}

// Cadastrar nova ficha
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const nascimento = document.getElementById("nascimento").value;
  const tipoSanguineo = document.getElementById("tipo-sanguineo").value;
  const alergias = document.getElementById("alergias").value.trim();
  const medicamentos = document.getElementById("medicamentos").value.trim();
  const queixa = document.getElementById("queixa").value.trim();

  const checkboxes = document.querySelectorAll('input[name="condicao"]:checked');
  const condicoes = Array.from(checkboxes).map(cb => cb.value);

  const novaFicha = {
    id: Date.now(),
    nome,
    nascimento,
    tipoSanguineo,
    alergias,
    medicamentos,
    condicoes,
    queixa,
    dataRegistro: new Date().toLocaleDateString("pt-BR")
  };

  pacientes.unshift(novaFicha);
  form.reset();
  salvarERenderizar();
});

// Excluir ficha
function excluirFicha(id) {
  pacientes = pacientes.filter(p => p.id !== id);
  salvarERenderizar();
}

// Filtro de busca em tempo real
campoBusca.addEventListener("input", (e) => {
  renderizarFichas(e.target.value);
});

// Inicializar
salvarERenderizar();
