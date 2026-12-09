// Constante de armazenamento e controle de ID
const CHAVE_PESSOAS = "pessoas";
let proximoId = 1;

// Referências do DOM
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");

// --- Funções de Cálculo e Formatação (Etapa anterior) ---

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "abaixo" };
  }
  if (imc < 25) {
    return { texto: "Peso normal", classe: "normal" };
  }
  if (imc < 30) {
    return { texto: "Sobrepeso", classe: "sobrepeso" };
  }
  return { texto: "Obesidade", classe: "obesidade" };
}

function formatar(valor, casasDecimais) {
  return valor.toFixed(casasDecimais).replace(".", ",");
}

// --- Persistência no localStorage (Tópicos 12, 13 e 14) ---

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

// --- Validação e Mensagens de Erro (Tópicos 9 e 10) ---

function validarDados(dados) {
  if (dados.nome.length < 2) {
    return "Informe o nome com no mínimo duas letras.";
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

// --- Manipulação de Dados e Tabela (Tópicos 2 a 7 + Desafio) ---

function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: Number(inputAltura.value),
    peso: Number(inputPeso.value),
  };
}

function adicionarPessoa(dados) {
  const novaPessoa = {
    id: proximoId++,
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso,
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

  const tdId = document.createElement("td");
  tdId.textContent = pessoa.id;

  const tdNome = document.createElement("td");
  tdNome.textContent = pessoa.nome;

  const tdIdade = document.createElement("td");
  tdIdade.textContent = `${pessoa.idade} anos`;

  const tdAltura = document.createElement("td");
  tdAltura.textContent = `${formatar(pessoa.altura, 2)} m`;

  const tdPeso = document.createElement("td");
  tdPeso.textContent = `${formatar(pessoa.peso, 1)} kg`;

  const tdImc = document.createElement("td");
  tdImc.textContent = formatar(imc, 1);

  const tdClassificacao = document.createElement("td");
  const selo = document.createElement("span");
  selo.classList.add("selo", classificacao.classe);
  selo.textContent = classificacao.texto;
  tdClassificacao.appendChild(selo);

  // Coluna de ação (Desafio)
  const tdAcoes = document.createElement("td");
  const btnApagar = document.createElement("button");
  btnApagar.type = "button";
  btnApagar.classList.add("btn-apagar");
  btnApagar.textContent = "Apagar";
  btnApagar.addEventListener("click", () => removerPessoa(pessoa.id));
  tdAcoes.appendChild(btnApagar);

  tr.appendChild(tdId);
  tr.appendChild(tdNome);
  tr.appendChild(tdIdade);
  tr.appendChild(tdAltura);
  tr.appendChild(tdPeso);
  tr.appendChild(tdImc);
  tr.appendChild(tdClassificacao);
  tr.appendChild(tdAcoes);

  return tr;
}

function render() {
  tabelaPessoas.innerHTML = "";
  pessoas.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    tabelaPessoas.appendChild(linha);
  });
}

// --- Evento de Envio e Inicialização (Tópicos 8, 11 e 15) ---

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

// Carregamento inicial
let pessoas = carregarPessoas();
ajustarContadorCodigo();
render();