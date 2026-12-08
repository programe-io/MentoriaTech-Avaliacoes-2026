// ==========================================
// 1. REFERÊNCIAS DO DOM E CONSTANTES
// ==========================================
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");
const totalPacientes = document.getElementById("total-pacientes");

const CHAVE_PESSOAS = "pessoas";
let proximoId = 1;

// ==========================================
// 2. CÁLCULO, CLASSIFICAÇÃO E FORMATAÇÃO
// ==========================================
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "azul" };
  }
  if (imc < 25) {
    return { texto: "Peso normal", classe: "verde" };
  }
  if (imc < 30) {
    return { texto: "Sobrepeso", classe: "amarelo" };
  }
  return { texto: "Obesidade", classe: "vermelho" };
}

function formatar(valor, casasDecimais) {
  return valor.toFixed(casasDecimais).replace(".", ",");
}

// ==========================================
// 3. LOCALSTORAGE E CONTADOR DE CÓDIGO
// ==========================================
function salvar() {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  if (dadosSalvos === null) {
    return [];
  }

  try {
    const lista = JSON.parse(dadosSalvos);
    if (Array.isArray(lista)) {
      return lista;
    }
    return [];
  } catch (erro) {
    console.error("Erro ao carregar dados do localStorage:", erro);
    return [];
  }
}

function ajustarContadorCodigo() {
  let maior = 0;
  pessoas.forEach((pessoa) => {
    if (pessoa.id > maior) {
      maior = pessoa.id;
    }
  });
  proximoId = maior + 1;
}

// ==========================================
// 4. LEITURA, VALIDAÇÃO E MENSAGENS DE ERRO
// ==========================================
function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: Number(inputAltura.value),
    peso: Number(inputPeso.value)
  };
}

function validarDados(dados) {
  if (dados.nome.length < 2) {
    return "Informe o nome com no mínimo de duas letras.";
  }

  if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
    return "A idade deve ser um número inteiro entre 1 e 120.";
  }

  if (isNaN(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
    return "A altura deve estar entre 0,50 m e 2,50 m.";
  }

  if (isNaN(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return "O peso deve estar entre 2 kg e 500 kg.";
  }

  return "";
}

function mostrarErro(texto) {
  mensagemDeErro.textContent = texto;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = "";
  mensagemDeErro.hidden = true;
}

// ==========================================
// 5. ADIÇÃO, REMOÇÃO E RENDERIZAÇÃO NA TABELA
// ==========================================
function adicionarPessoa(dados) {
  const novaPessoa = {
    id: proximoId++,
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso
  };

  pessoas.push(novaPessoa);
}

function removerPessoa(id) {
  pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
  salvar();
  render();
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  // Coluna Código
  const tdId = document.createElement("td");
  tdId.innerHTML = `<strong>#${pessoa.id}</strong>`;
  tr.appendChild(tdId);

  // Coluna Nome
  const tdNome = document.createElement("td");
  tdNome.textContent = pessoa.nome;
  tr.appendChild(tdNome);

  // Coluna Idade
  const tdIdade = document.createElement("td");
  tdIdade.textContent = `${pessoa.idade} anos`;
  tr.appendChild(tdIdade);

  // Coluna Altura formatada
  const tdAltura = document.createElement("td");
  tdAltura.textContent = `${formatar(pessoa.altura, 2)} m`;
  tr.appendChild(tdAltura);

  // Coluna Peso formatado
  const tdPeso = document.createElement("td");
  tdPeso.textContent = `${formatar(pessoa.peso, 1)} KG`;
  tr.appendChild(tdPeso);

  // Coluna IMC formatado
  const tdImc = document.createElement("td");
  tdImc.textContent = formatar(imc, 1);
  tr.appendChild(tdImc);

  // Coluna Classificação (Selo colorido)
  const tdClassificacao = document.createElement("td");
  const selo = document.createElement("span");
  selo.classList.add("selo", classificacao.classe);
  selo.textContent = classificacao.texto;
  tdClassificacao.appendChild(selo);
  tr.appendChild(tdClassificacao);

  // Coluna Ação (Desafio: Botão Apagar)
  const tdAcao = document.createElement("td");
  const btnApagar = document.createElement("button");
  btnApagar.type = "button";
  btnApagar.className = "btn-apagar";
  btnApagar.textContent = "Apagar";
  btnApagar.addEventListener("click", () => removerPessoa(pessoa.id));
  tdAcao.appendChild(btnApagar);
  tr.appendChild(tdAcao);

  return tr;
}

function render() {
  tabelaPessoas.innerHTML = "";
  totalPacientes.textContent = `${pessoas.length} ${pessoas.length === 1 ? "paciente" : "pacientes"}`;

  if (pessoas.length === 0) {
    tabelaPessoas.innerHTML = `<tr><td colspan="8" class="vazio">Nenhum paciente cadastrado ainda.</td></tr>`;
    return;
  }

  pessoas.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    tabelaPessoas.appendChild(linha);
  });
}

// ==========================================
// 6. EVENTO DE ENVIO E INICIALIZAÇÃO
// ==========================================
formPessoa.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = lerFormulario();
  const erro = validarDados(dados);

  if (erro !== "") {
    mostrarErro(erro);
    return;
  }

  limparErro();
  adicionarPessoa(dados);
  salvar();
  formPessoa.reset();
  inputNome.focus();
  render();
});

// Inicialização da aplicação
let pessoas = carregarPessoas();
ajustarContadorCodigo();
render();