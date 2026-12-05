// ---------- Dados e identificador ----------
const CHAVE_PESSOAS = "pessoas";
let pessoas = [];
let contadorCodigo = 0;
let idEmEdicao = null; // null = cadastrando uma pessoa nova

function gerarCodigo() {
  return ++contadorCodigo;
}

// ---------- Elementos da página ----------
const form = document.getElementById("form-pessoa");
const tituloForm = document.getElementById("titulo-form");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const mensagemDeErro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");

// ========== INÍCIO: regras de negócio ==========
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
  if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
  return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}
// ========== FIM: regras de negócio ==========

// ---------- Tabela ----------
function criarCelula(conteudo) {
  const celula = document.createElement("td");
  celula.textContent = conteudo;
  return celula;
}

function criarBotao(texto, classe, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.className = classe;
  botao.addEventListener("click", acao);
  return botao;
}

function criarLinha(pessoa) {
  const linha = document.createElement("tr");
  linha.dataset.id = pessoa.id;

  if (pessoa.id === idEmEdicao) {
    linha.className = "em-edicao";
  }

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  linha.appendChild(criarCelula(pessoa.nome));
  linha.appendChild(criarCelula(pessoa.idade));
  linha.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
  linha.appendChild(criarCelula(formatar(pessoa.peso, 1) + " KG"));
  linha.appendChild(criarCelula(formatar(imc, 1)));

  const selo = document.createElement("span");
  selo.className = "selo " + classificacao.classe;
  selo.textContent = classificacao.texto;
  const celulaSelo = criarCelula("");
  celulaSelo.appendChild(selo);
  linha.appendChild(celulaSelo);

  const acoes = criarCelula("");
  acoes.className = "acoes";
  acoes.appendChild(criarBotao("Editar", "editar", () => editar(pessoa.id)));
  acoes.appendChild(criarBotao("Remover", "remover", () => remover(pessoa.id)));
  linha.appendChild(acoes);

  return linha;
}

function render() {
  tabelaPessoas.innerHTML = "";

  if (pessoas.length === 0) {
    const linha = document.createElement("tr");
    const celula = criarCelula("Nenhuma pessoa cadastrada ainda");
    celula.colSpan = 7;
    celula.className = "vazio";
    linha.appendChild(celula);
    tabelaPessoas.appendChild(linha);
    return;
  }

  pessoas.forEach((pessoa) => {
    tabelaPessoas.appendChild(criarLinha(pessoa));
  });
}

// ---------- Mensagens de erro ----------
function mostrarErro(mensagem) {
  mensagemDeErro.textContent = mensagem;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.hidden = true;
}

// ---------- Formulário ----------
function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: Number(inputAltura.value),
    peso: Number(inputPeso.value)
  };
}

// Retorna a mensagem de erro, ou "" se estiver tudo certo
function validarDados(dados) {
  if (dados.nome.length < 2) {
    return "Informe o nome com no mínimo de duas letras";
  }
  if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
    return "A idade deve ser um número inteiro entre 1 e 120";
  }
  if (dados.altura < 0.5 || dados.altura > 2.5) {
    return "A altura deve estar entre 0,5 e 2,5 m";
  }
  if (dados.peso < 2 || dados.peso > 500) {
    return "O peso deve estar entre 2 e 500 kg";
  }
  return "";
}

function adicionarPessoa(dados) {
  pessoas.push({
    id: gerarCodigo(),
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso
  });
}

function limparFormulario() {
  form.reset();
  limparErro();
  idEmEdicao = null;
  tituloForm.textContent = "Nova pessoa";
  btnCancelar.hidden = true;
}

// ---------- localStorage ----------
function salvar() {
  try {
    localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
  } catch (e) {
    mostrarErro("Este ambiente não permite salvar os dados");
  }
}

function carregarPessoas() {
  try {
    const texto = localStorage.getItem(CHAVE_PESSOAS);

    if (texto === null) return [];

    const lista = JSON.parse(texto);

    if (!Array.isArray(lista)) {
      throw new Error("O conteúdo salvo não é uma lista");
    }
    return lista;
  } catch (e) {
    mostrarErro("Não foi possível carregar os dados salvos");
    return [];
  }
}

function ajustarContador() {
  let maior = 0;

  pessoas.forEach((pessoa) => {
    if (pessoa.id > maior) maior = pessoa.id;
  });

  contadorCodigo = maior;
}

// ---------- Editar (extra) e apagar (desafio) ----------
function editar(id) {
  const pessoa = pessoas.find((item) => item.id === id);

  limparErro();
  idEmEdicao = id;
  inputNome.value = pessoa.nome;
  inputIdade.value = pessoa.idade;
  inputAltura.value = pessoa.altura;
  inputPeso.value = pessoa.peso;
  tituloForm.textContent = "Editar pessoa";
  btnCancelar.hidden = false;
  render();
}

function remover(id) {
  pessoas = pessoas.filter((item) => item.id !== id);

  if (id === idEmEdicao) {
    limparFormulario();
  }
  salvar();
  render();
}

// ---------- Eventos ----------
form.addEventListener("submit", (e) => {
  e.preventDefault(); // não recarrega a página

  const dados = lerFormulario();
  const erro = validarDados(dados);

  if (erro !== "") {
    mostrarErro(erro);
    return;
  }

  limparErro();

  if (idEmEdicao === null) {
    adicionarPessoa(dados);
  } else {
    Object.assign(pessoas.find((item) => item.id === idEmEdicao), dados);
  }

  limparFormulario();
  salvar();
  inputNome.focus();
  render();
});

// Alguns editores online bloqueiam o envio de formulários.
// Por isso o clique em Salvar dispara o evento "submit" manualmente.
btnSalvar.addEventListener("click", (e) => {
  e.preventDefault();
  form.dispatchEvent(new Event("submit", { cancelable: true }));
});

btnCancelar.addEventListener("click", () => {
  limparFormulario();
  render();
});

// ---------- Início ----------
pessoas = carregarPessoas();
ajustarContador();
render();