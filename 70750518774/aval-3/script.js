const CHAVE_PESSOAS = "pessoas";

// Referências do DOM
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const corpoTabela = document.getElementById("corpo-tabela");

// Controle de código sequencial
let contadorId = 0;

function gerarCodigo() {
  return ++contadorId;
}

function ajustarContadorDeCodigo(lista) {
  let maior = 0;
  lista.forEach((pessoa) => {
    if (pessoa.id > maior) {
      maior = pessoa.id;
    }
  });
  contadorId = maior;
}

// Cálculo, classificação e formatação
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "selo-abaixo" };
  }
  if (imc < 25) {
    return { texto: "Peso normal", classe: "selo-normal" };
  }
  if (imc < 30) {
    return { texto: "Sobrepeso", classe: "selo-sobrepeso" };
  }
  return { texto: "Obesidade", classe: "selo-obesidade" };
}

function formatar(valor, casasDecimais) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casasDecimais,
    maximumFractionDigits: casasDecimais
  });
}

// Mensagens de erro
function mostrarErro(mensagem) {
  mensagemDeErro.textContent = mensagem;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = "";
  mensagemDeErro.hidden = true;
}

// Leitura e validação do formulário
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
  if (Number.isNaN(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
    return "A altura deve estar entre 0,5 m e 2,5 m.";
  }
  if (Number.isNaN(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return "O peso deve estar entre 2 KG e 500 KG.";
  }
  return "";
}

// Persistência com localStorage
function salvar(lista) {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(lista));
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  if (dadosSalvos === null) {
    return [];
  }

  try {
    const parsed = JSON.parse(dadosSalvos);
    if (!Array.isArray(parsed)) {
      throw new Error("Formato inválido de dados no localStorage.");
    }
    return parsed;
  } catch (erro) {
    console.error("Erro ao carregar pessoas do localStorage:", erro);
    return [];
  }
}

// Manipulação de dados e tabela
function adicionarPessoa(dados) {
  const novaPessoa = {
    id: gerarCodigo(),
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso
  };
  pessoas.push(novaPessoa);
}

function removerPessoa(id) {
  pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
  salvar(pessoas);
  render();
}

function criarCelula(conteudo) {
  const td = document.createElement("td");
  if (conteudo instanceof Node) {
    td.appendChild(conteudo);
  } else {
    td.textContent = conteudo;
  }
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  const selo = document.createElement("span");
  selo.classList.add("selo", classificacao.classe);
  selo.textContent = classificacao.texto;

  const btnExcluir = document.createElement("button");
  btnExcluir.type = "button";
  btnExcluir.classList.add("btn-excluir");
  btnExcluir.textContent = "Apagar";
  btnExcluir.dataset.id = pessoa.id;

  tr.appendChild(criarCelula(pessoa.id));
  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(`${formatar(pessoa.altura, 2)} m`));
  tr.appendChild(criarCelula(`${formatar(pessoa.peso, 1)} KG`));
  tr.appendChild(criarCelula(formatar(imc, 1)));
  tr.appendChild(criarCelula(selo));
  tr.appendChild(criarCelula(btnExcluir));

  return tr;
}

function render() {
  corpoTabela.textContent = "";

  if (pessoas.length === 0) {
    const trVazia = document.createElement("tr");
    const tdVazia = document.createElement("td");
    tdVazia.colSpan = 8;
    tdVazia.classList.add("vazio");
    tdVazia.textContent = "Não há pessoas cadastradas no momento.";
    trVazia.appendChild(tdVazia);
    corpoTabela.appendChild(trVazia);
    return;
  }

  pessoas.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    corpoTabela.appendChild(linha);
  });
}

// Eventos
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
  salvar(pessoas);

  formPessoa.reset();
  inputNome.focus();
  render();
});

corpoTabela.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-excluir")) {
    const id = Number(e.target.dataset.id);
    removerPessoa(id);
  }
});

// Inicialização da aplicação
let pessoas = carregarPessoas();
ajustarContadorDeCodigo(pessoas);
render();