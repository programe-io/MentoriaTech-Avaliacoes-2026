const CHAVE_PESSOAS = "pessoas";

const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemDeErro = document.getElementById("erro");

let pessoas = [];
let proximoId = 0;

function formatarNumero(valor, casasDecimais) {
  return Number(valor).toFixed(casasDecimais);
}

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

function mostrarErro(mensagem) {
  mensagemDeErro.textContent = mensagem;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = "";
  mensagemDeErro.hidden = true;
}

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
    return "A altura deve estar entre 0.5 m e 2.5 m.";
  }
  if (Number.isNaN(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return "O peso deve estar entre 2 kg e 500 kg.";
  }
  return "";
}

function ajustarContadorCodigo() {
  let maior = 0;
  pessoas.forEach((pessoa) => {
    if (pessoa.id > maior) {
      maior = pessoa.id;
    }
  });
  proximoId = maior;
}

function adicionarPessoa(dados) {
  proximoId += 1;
  const novaPessoa = {
    id: proximoId,
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso
  };
  pessoas.push(novaPessoa);
}

function salvar() {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  if (!dadosSalvos) {
    return [];
  }

  try {
    const parsed = JSON.parse(dadosSalvos);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (erro) {
    mostrarErro("Não foi possível carregar os dados salvos.");
    return [];
  }
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  const tdNome = document.createElement("td");
  tdNome.textContent = pessoa.nome;

  const tdIdade = document.createElement("td");
  tdIdade.textContent = pessoa.idade;

  const tdAltura = document.createElement("td");
  tdAltura.textContent = `${formatarNumero(pessoa.altura, 2)} m`;

  const tdPeso = document.createElement("td");
  tdPeso.textContent = `${formatarNumero(pessoa.peso, 1)} KG`;

  const tdImc = document.createElement("td");
  tdImc.textContent = formatarNumero(imc, 1);

  const tdClassificacao = document.createElement("td");
  const selo = document.createElement("span");
  selo.classList.add("selo", classificacao.classe);
  selo.textContent = classificacao.texto;
  tdClassificacao.appendChild(selo);

  const tdAcoes = document.createElement("td");
  tdAcoes.className = "acoes";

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

  if (pessoas.length === 0) {
    const trVazio = document.createElement("tr");
    const tdVazio = document.createElement("td");
    tdVazio.colSpan = 7;
    tdVazio.className = "vazio";
    tdVazio.textContent = "Nenhuma pessoa cadastrada.";
    trVazio.appendChild(tdVazio);
    tabelaPessoas.appendChild(trVazio);
    return;
  }

  pessoas.forEach((pessoa) => {
    tabelaPessoas.appendChild(criarLinha(pessoa));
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

pessoas = carregarPessoas();
ajustarContadorCodigo();
render();