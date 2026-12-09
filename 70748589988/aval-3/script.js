// Referências do DOM
const formPessoa = document.getElementById('form-pessoa');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const inputAltura = document.getElementById('altura');
const inputPeso = document.getElementById('peso');
const mensagemDeErro = document.getElementById('erro');
const tabelaPessoas = document.getElementById('tabela-pessoas');

// Constantes e controle de ID
const CHAVE_PESSOAS = 'pessoas';
let proximoId = 1;

// Funções de cálculo, classificação e formatação
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: 'Abaixo do peso', classe: 'azul' };
  }
  if (imc < 25) {
    return { texto: 'Peso normal', classe: 'verde' };
  }
  if (imc < 30) {
    return { texto: 'Sobrepeso', classe: 'amarelo' };
  }
  return { texto: 'Obesidade', classe: 'vermelho' };
}

function formatar(valor, casasDecimais) {
  return valor.toFixed(casasDecimais).replace('.', ',');
}

// Persistência no localStorage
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
    console.error('Erro ao ler dados do localStorage:', erro);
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
    return 'Informe o nome com no mínimo de duas letras.';
  }

  if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
    return 'A idade deve ser um número inteiro entre 1 e 120.';
  }

  if (!Number.isFinite(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
    return 'A altura deve ser um número entre 0,50m e 2,50m.';
  }

  if (!Number.isFinite(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return 'O peso deve ser um número entre 2kg e 500kg.';
  }

  return '';
}

function mostrarErro(mensagem) {
  mensagemDeErro.textContent = mensagem;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = '';
  mensagemDeErro.hidden = true;
}

// Manipulação da lista de pessoas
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

// Renderização da tabela
function criarLinha(pessoa) {
  const tr = document.createElement('tr');

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  const tdId = document.createElement('td');
  tdId.textContent = `#${pessoa.id}`;
  tr.appendChild(tdId);

  const tdNome = document.createElement('td');
  tdNome.textContent = pessoa.nome;
  tr.appendChild(tdNome);

  const tdIdade = document.createElement('td');
  tdIdade.textContent = `${pessoa.idade} anos`;
  tr.appendChild(tdIdade);

  const tdAltura = document.createElement('td');
  tdAltura.textContent = `${formatar(pessoa.altura, 2)} m`;
  tr.appendChild(tdAltura);

  const tdPeso = document.createElement('td');
  tdPeso.textContent = `${formatar(pessoa.peso, 1)} KG`;
  tr.appendChild(tdPeso);

  const tdImc = document.createElement('td');
  tdImc.textContent = formatar(imc, 1);
  tr.appendChild(tdImc);

  const tdClassificacao = document.createElement('td');
  const selo = document.createElement('span');
  selo.classList.add('selo', classificacao.classe);
  selo.textContent = classificacao.texto;
  tdClassificacao.appendChild(selo);
  tr.appendChild(tdClassificacao);

  const tdAcoes = document.createElement('td');
  const btnApagar = document.createElement('button');
  btnApagar.type = 'button';
  btnApagar.textContent = 'Apagar';
  btnApagar.classList.add('btn-apagar');
  btnApagar.addEventListener('click', () => removerPessoa(pessoa.id));
  tdAcoes.appendChild(btnApagar);
  tr.appendChild(tdAcoes);

  return tr;
}

function render() {
  tabelaPessoas.innerHTML = '';

  pessoas.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    tabelaPessoas.appendChild(linha);
  });
}

// Evento de envio do formulário
formPessoa.addEventListener('submit', (e) => {
  e.preventDefault();

  const dados = lerFormulario();
  const erro = validarDados(dados);

  if (erro !== '') {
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