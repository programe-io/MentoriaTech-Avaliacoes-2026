// Controle de identificador único e lista de pacientes
let contadorCodigo = 0;
const pessoas = [];

function gerarCodigo() {
  return ++contadorCodigo;
}

// Referência ao corpo da tabela
const tabelaPessoas = document.getElementById("tabela-pessoas");

// Criação de células e linhas da tabela
function criarCelula(texto, classe = "") {
  const td = document.createElement("td");
  td.textContent = texto;
  if (classe) {
    td.classList.add(classe);
  }
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = pessoa.id;

  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(formatar(pessoa.altura, 2)));
  tr.appendChild(criarCelula(formatar(pessoa.peso, 1)));

  // Células preparadas para a continuação do projeto (IMC, Classificação e Ações)
  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  tr.appendChild(criarCelula(formatar(imc, 2)));
  tr.appendChild(criarCelula(classificacao.texto, classificacao.classe));
  tr.appendChild(criarCelula("—"));

  return tr;
}

// Função de renderização condicional
function render() {
  tabelaPessoas.innerHTML = "";

  if (pessoas.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.classList.add("vazio");
    td.textContent = "Nenhuma pessoa cadastrada ainda";
    tr.appendChild(td);
    tabelaPessoas.appendChild(tr);
    return;
  }

  pessoas.forEach((pessoa) => {
    const linha = criarLinha(pessoa);
    tabelaPessoas.appendChild(linha);
  });
}

// ================= INÍCIO DAS REGRAS DE NEGÓCIO =================

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "abaixo-peso" };
  } else if (imc < 25) {
    return { texto: "Peso normal", classe: "peso-normal" };
  } else if (imc < 30) {
    return { texto: "Sobrepeso", classe: "sobrepeso" };
  } else if (imc < 35) {
    return { texto: "Obesidade Grau I", classe: "obesidade-1" };
  } else if (imc < 40) {
    return { texto: "Obesidade Grau II", classe: "obesidade-2" };
  } else {
    return { texto: "Obesidade Grau III", classe: "obesidade-3" };
  }
}

function formatar(valor, casasDecimais) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casasDecimais,
    maximumFractionDigits: casasDecimais
  });
}

// ================= FIM DAS REGRAS DE NEGÓCIO =================

// Chamada inicial para renderizar a tabela
render();
