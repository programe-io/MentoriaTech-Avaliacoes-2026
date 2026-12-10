
let pacientes = [];

try {
  pacientes = JSON.parse(
    localStorage.getItem("controleIMC") || "[]"
  );

  if (!Array.isArray(pacientes)) pacientes = [];
} catch (erro) {
  pacientes = [];
}

const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

function salvarDados() {
  try {
    localStorage.setItem(
      "controleIMC",
      JSON.stringify(pacientes)
    );
  } catch (erro) {
    alert("Não foi possível salvar os dados.");
  }
}

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function atualizarLista() {
  lista.innerHTML = "";

  const filtro = document.getElementById("pesquisa")
    .value.toLowerCase().trim();

  const encontrados = pacientes
    .map((p, i) => ({ p, i }))
    .filter(item =>
      item.p.nome.toLowerCase().includes(filtro)
    );

  if (encontrados.length === 0) {
    lista.innerHTML =
      '<tr><td colspan="6">Nenhum paciente cadastrado.</td></tr>';
  }

  encontrados.forEach(item => {
    const p = item.p;
    const linha = document.createElement("tr");

    [p.nome, p.idade + " anos", p.peso + " kg",
     p.altura + " m", p.imc.toFixed(2)].forEach(valor => {
      const td = document.createElement("td");
      td.textContent = valor;
      linha.appendChild(td);
    });

    const acoes = document.createElement("td");

    const editar = document.createElement("button");
    editar.textContent = "Editar";
    editar.className = "editar";
    editar.onclick = () => editarPaciente(item.i);

    const apagar = document.createElement("button");
    apagar.textContent = "Apagar";
    apagar.className = "apagar";
    apagar.onclick = () => apagarPaciente(item.i);

    acoes.append(editar, apagar);
    linha.appendChild(acoes);
    lista.appendChild(linha);
  });

  document.getElementById("total").textContent =
    pacientes.length;
}

function limparFormulario() {
  formulario.reset();
  document.getElementById("indice").value = "";
  document.getElementById("botaoSalvar").textContent =
    "Cadastrar paciente";
}

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = Number(document.getElementById("idade").value);
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);
  const indice = document.getElementById("indice").value;

  if (
    !nome ||
    !Number.isFinite(idade) ||
    !Number.isFinite(peso) ||
    !Number.isFinite(altura) ||
    idade < 1 || idade > 120 ||
    peso <= 0 ||
    altura < 0.5 || altura > 2.5
  ) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const paciente = {
    nome,
    idade,
    peso,
    altura,
    imc: calcularIMC(peso, altura)
  };

  if (indice === "") {
    pacientes.push(paciente);
    alert("Paciente cadastrado com sucesso!");
  } else {
    pacientes[Number(indice)] = paciente;
    alert("Paciente atualizado com sucesso!");
  }

  salvarDados();
  atualizarLista();
  mostrarResultado(paciente);
  limparFormulario();
});

function mostrarResultado(p) {
  const resultado = document.getElementById("resultado");

  resultado.hidden = false;
  resultado.textContent =
    "Paciente: " + p.nome +
    " | IMC: " + p.imc.toFixed(2) +
    ". O IMC é um indicador e não determina sozinho a condição de saúde.";
}

function editarPaciente(indice) {
  const p = pacientes[indice];

  document.getElementById("nome").value = p.nome;
  document.getElementById("idade").value = p.idade;
  document.getElementById("peso").value = p.peso;
  document.getElementById("altura").value = p.altura;
  document.getElementById("indice").value = indice;

  document.getElementById("botaoSalvar").textContent =
    "Salvar alterações";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function apagarPaciente(indice) {
  if (confirm("Deseja realmente apagar este paciente?")) {
    pacientes.splice(indice, 1);
    salvarDados();
    atualizarLista();

    document.getElementById("resultado").hidden = true;

    alert("Paciente apagado com sucesso!");
  }
}

document.getElementById("botaoLimpar")
  .addEventListener("click", limparFormulario);

document.getElementById("pesquisa")
  .addEventListener("input", atualizarLista);

atualizarLista();
