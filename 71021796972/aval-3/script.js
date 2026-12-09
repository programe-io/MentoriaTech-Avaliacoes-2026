const CHAVE_STORAGE = "ficha_anamnese_pacientes_v1";

let pacientes = carregarPacientes();
let contadorId = calcularProximoId(pacientes);

const form = document.getElementById("form-anamnese");
const inputId = document.getElementById("paciente-id");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const inputQueixa = document.getElementById("queixa");
const inputObservacoes = document.getElementById("observacoes");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const erroForm = document.getElementById("erro-form");

const buscaNome = document.getElementById("busca-nome");
const filtroImc = document.getElementById("filtro-imc");
const corpoTabela = document.getElementById("corpo-tabela");

function carregarPacientes() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    return salvo ? JSON.parse(salvo) : [];
  } catch {
    return [];
  }
}

function salvarPacientes() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pacientes));
}

function calcularProximoId(lista) {
  const maiorId = lista.reduce((max, item) => (item.id > max ? item.id : max), 0);
  return maiorId;
}

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "selo-baixo" };
  }
  if (imc < 25) {
    return { texto: "Peso normal", classe: "selo-normal" };
  }
  if (imc < 30) {
    return { texto: "Sobrepeso", classe: "selo-sobrepeso" };
  }
  return { texto: "Obesidade", classe: "selo-obesidade" };
}

function formatarNumero(valor, casas = 2) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

function mostrarErro(msg) {
  erroForm.textContent = msg;
  erroForm.classList.remove("escondido");
}

function limparErro() {
  erroForm.textContent = "";
  erroForm.classList.add("escondido");
}

function resetarFormulario() {
  form.reset();
  inputId.value = "";
  tituloForm.textContent = "Nova ficha de anamnese";
  btnSalvar.textContent = "Salvar ficha";
  btnCancelar.classList.add("escondido");
  limparErro();
}

function validarCampos(nome, idade, peso, altura, queixa) {
  if (!nome) return "O nome do paciente é obrigatório.";
  if (!Number.isInteger(idade) || idade <= 0 || idade > 120) {
    return "Informe uma idade válida entre 1 e 120 anos.";
  }
  if (Number.isNaN(peso) || peso <= 0) {
    return "Informe um peso válido maior que zero.";
  }
  if (Number.isNaN(altura) || altura <= 0 || altura > 2.5) {
    return "Informe uma altura válida em metros (ex.: 1.70).";
  }
  if (!queixa) return "Informe a queixa principal do paciente.";
  return "";
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function obterListaFiltrada() {
  const termo = buscaNome.value.trim().toLowerCase();
  const classificacaoSelecionada = filtroImc.value;

  return pacientes.filter((p) => {
    const imc = calcularIMC(p.peso, p.altura);
    const infoImc = classificarIMC(imc);

    const bateNome = p.nome.toLowerCase().includes(termo);
    const bateClassificacao =
      classificacaoSelecionada === "todas" ||
      infoImc.texto === classificacaoSelecionada;

    return bateNome && bateClassificacao;
  });
}

function render() {
  salvarPacientes();
  const filtrados = obterListaFiltrada();
  corpoTabela.innerHTML = "";

  if (filtrados.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 9;
    td.className = "vazio";
    td.textContent = "Nenhuma ficha de anamnese encontrada.";
    tr.appendChild(td);
    corpoTabela.appendChild(tr);
    return;
  }

  filtrados.forEach((p) => {
    const imc = calcularIMC(p.peso, p.altura);
    const infoImc = classificarIMC(imc);

    const tr = document.createElement("tr");
    tr.dataset.id = String(p.id);
    tr.innerHTML = `
      <td>${p.id}</td>
      <td><strong>${escaparHTML(p.nome)}</strong></td>
      <td>${p.idade} anos</td>
      <td>${formatarNumero(p.peso, 1)} kg</td>
      <td>${formatarNumero(p.altura, 2)} m</td>
      <td>${formatarNumero(imc, 2)}</td>
      <td><span class="selo ${infoImc.classe}">${infoImc.texto}</span></td>
      <td title="${escaparHTML(p.observacoes || "")}">${escaparHTML(p.queixa)}</td>
      <td>
        <div class="acoes-linha">
          <button type="button" class="btn-mini" data-acao="editar" data-id="${p.id}">Editar</button>
          <button type="button" class="btn-mini excluir" data-acao="excluir" data-id="${p.id}">Excluir</button>
        </div>
      </td>
    `;
    corpoTabela.appendChild(tr);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  limparErro();

  const nome = inputNome.value.trim();
  const idade = Number(inputIdade.value);
  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);
  const queixa = inputQueixa.value.trim();
  const observacoes = inputObservacoes.value.trim();

  const erro = validarCampos(nome, idade, peso, altura, queixa);
  if (erro) {
    mostrarErro(erro);
    return;
  }

  if (inputId.value) {
    const idEditado = Number(inputId.value);
    const paciente = pacientes.find((item) => item.id === idEditado);
    if (paciente) {
      paciente.nome = nome;
      paciente.idade = idade;
      paciente.peso = peso;
      paciente.altura = altura;
      paciente.queixa = queixa;
      paciente.observacoes = observacoes;
    }
  } else {
    pacientes.push({
      id: ++contadorId,
      nome,
      idade,
      peso,
      altura,
      queixa,
      observacoes,
    });
  }

  resetarFormulario();
  render();
});

btnCancelar.addEventListener("click", resetarFormulario);

corpoTabela.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-acao]");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "editar") {
    const paciente = pacientes.find((item) => item.id === id);
    if (!paciente) return;

    inputId.value = String(paciente.id);
    inputNome.value = paciente.nome;
    inputIdade.value = String(paciente.idade);
    inputPeso.value = String(paciente.peso);
    inputAltura.value = String(paciente.altura);
    inputQueixa.value = paciente.queixa;
    inputObservacoes.value = paciente.observacoes || "";

    tituloForm.textContent = `Editando ficha #${paciente.id}`;
    btnSalvar.textContent = "Atualizar ficha";
    btnCancelar.classList.remove("escondido");
    limparErro();
    inputNome.focus();
  } else if (acao === "excluir") {
    pacientes = pacientes.filter((item) => item.id !== id);
    if (inputId.value === String(id)) {
      resetarFormulario();
    }
    render();
  }
});

buscaNome.addEventListener("input", render);
filtroImc.addEventListener("change", render);

render();