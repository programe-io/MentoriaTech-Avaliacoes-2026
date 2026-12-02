const CHAVE_PESSOAS = "pessoas";

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const corpoTabela = document.getElementById("corpo-tabela");

let proximoId = 1;
let pessoas = carregarPessoas();

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "amarelo" };
  if (imc < 25) return { texto: "Peso normal", classe: "verde" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "amarelo" };
  return { texto: "Obesidade", classe: "vermelho" };
}

function formatar(valor, casasDecimais) {
  return valor.toFixed(casasDecimais).replace(".", ",");
}

function salvar() {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  if (!dadosSalvos) return [];

  try {
    const lista = JSON.parse(dadosSalvos);
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    console.error("Erro ao carregar dados:", erro);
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

function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: Number(inputAltura.value.replace(",", ".")),
    peso: Number(inputPeso.value.replace(",", ".")),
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
    return "A altura deve ser um valor entre 0,50m e 2,50m.";
  }
  if (isNaN(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return "O peso deve ser um valor entre 2kg e 500kg.";
  }
  return "";
}

function mostrarErro(mensagem) {
  mensagemDeErro.textContent = mensagem;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = "";
  mensagemDeErro.hidden = true;
}

function adicionarPessoa(dados) {
  pessoas.push({
    id: proximoId++,
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso,
  });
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

  const colunas = [
    pessoa.nome,
    pessoa.idade,
    `${formatar(pessoa.altura, 2)} m`,
    `${formatar(pessoa.peso, 1)} KG`,
    formatar(imc, 1),
  ];

  colunas.forEach((valor) => {
    const td = document.createElement("td");
    td.textContent = valor;
    tr.appendChild(td);
  });

  const tdClassificacao = document.createElement("td");
  const selo = document.createElement("span");
  selo.classList.add("selo", classificacao.classe);
  selo.textContent = classificacao.texto;
  tdClassificacao.appendChild(selo);
  tr.appendChild(tdClassificacao);

  const tdAcoes = document.createElement("td");
  const btnApagar = document.createElement("button");
  btnApagar.textContent = "Apagar";
  btnApagar.type = "button";
  btnApagar.classList.add("btn-apagar");
  btnApagar.addEventListener("click", () => removerPessoa(pessoa.id));
  tdAcoes.appendChild(btnApagar);
  tr.appendChild(tdAcoes);

  return tr;
}

function render() {
  corpoTabela.innerHTML = "";
  pessoas.forEach((pessoa) => {
    corpoTabela.appendChild(criarLinha(pessoa));
  });
}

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

ajustarContadorCodigo();
render();