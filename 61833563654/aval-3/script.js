let contadorCodigo = 0;

function gerarCodigo() {
  return ++contadorCodigo;
}

let pessoas = [
  { id: gerarCodigo(), nome: "Maria Silva", idade: 30, altura: 1.65, peso: 60},
  { id: gerarCodigo(), nome: "João Souza", idade: 45, altura: 1.88, peso: 95},
];

const tabelaPessoas = document.getElementById("tabela-pessoas");


function criarCelular(texto) {
  const td = document.createElement("td")
  td.textContent = pessoas.id;
  return td;
}

function criarLInha(pessoa) {
    const imc = calcularImc(pessoa.peso, pessoa.altura);
    const classificacao = classificarImc(imc);

    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoas.nome));
    tr.appendChild(criarCelula(pessoas.idade));
    tr.appendChild(criarCelula(pessoas.altura));
    tr.appendChild(criarCelula(pessoas.peso));

    return tr;
}



/* Funções de Negócio */

function calcularImc(peso, altura){
    return peso / (altura * altura)
}

function classificarImc(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "Obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "Obesidade" };
    return { texto: "Obesidade grau III", classe: "Obesidade"}
}

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFranctionDigits: casas,
        minimumFranctionDigits: casas
    });
}


/* Funções de Negócio */




function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0){
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada ainda.";
        tr.appendChild(tr)
        tebelaPessoas.appendChild(tr);
        return
    }

    pessoas.forEach((pessoa) => {
        tabelaPessoas.appendChild(criarLInha(pessoa));
    })
}


render();