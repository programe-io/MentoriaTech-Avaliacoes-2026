const form = document.getElementById("form-pessoa");
const corpoTabela = document.getElementById("lista-pacientes");
const mensagem = document.getElementById("mensagem");
const CHAVE = "ficha-anamnese-pacientes";

let pessoas = carregar();
let contador = pessoas.reduce((maior, p) => Math.max(maior, p.codigo), 0);

function carregar() {
  const salvo = localStorage.getItem(CHAVE);
  return salvo ? JSON.parse(salvo) : [];
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(pessoas));
}

function calcularImc(peso, altura) {
  return peso / (altura * altura);
}

function classificar(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
  if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
  return { texto: "Obesidade grau III", classe: "obesidade" };
}

function criarCelula(texto, classe) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (classe) td.className = classe;
  return td;
}

function criarLinha(pessoa) {
  const imc = calcularImc(pessoa.peso, pessoa.altura);
  const resultado = classificar(imc);

  const tr = document.createElement("tr");
  tr.appendChild(criarCelula(pessoa.codigo));
  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade + " anos"));
  tr.appendChild(criarCelula(pessoa.altura.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) + " m"));
  tr.appendChild(criarCelula(pessoa.peso.toLocaleString("pt-BR", { minimumFractionDigits: 1 }) + " kg"));
  tr.appendChild(criarCelula(imc.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })));
  tr.appendChild(criarCelula(resultado.texto, resultado.classe));

  const tdAcao = document.createElement("td");
  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "Excluir";
  btnExcluir.dataset.codigo = pessoa.codigo;
  tdAcao.appendChild(btnExcluir);
  tr.appendChild(tdAcao);

  return tr;
}

function render() {
  corpoTabela.innerHTML = "";

  if (pessoas.length === 0) {
    corpoTabela.innerHTML = '<tr><td colspan="8" class="vazio">Nenhum paciente cadastrado.</td></tr>';
    return;
  }

  pessoas.forEach(function (pessoa) {
    corpoTabela.appendChild(criarLinha(pessoa));
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = Number(document.getElementById("idade").value);
  const altura = Number(document.getElementById("altura").value);
  const peso = Number(document.getElementById("peso").value);

  if (!nome || !idade || !altura || !peso) {
    mensagem.textContent = "Preencha todos os campos.";
    return;
  }
  mensagem.textContent = "";

  const pessoa = {
    codigo: ++contador,
    nome: nome,
    idade: idade,
    altura: altura,
    peso: peso
  };

  pessoas.push(pessoa);
  salvar();
  render();
  form.reset();
  document.getElementById("nome").focus();
});

corpoTabela.addEventListener("click", function (event) {
  const botao = event.target.closest("button");
  if (!botao) return;

  const codigo = Number(botao.dataset.codigo);
  pessoas = pessoas.filter(function (p) { return p.codigo !== codigo; });
  salvar();
  render();
});

render();