let contadorCodigo = 0;

function gerarCodigo() {
  return ++contadorCodigo;
}
let pessoas = [
  {id: gerarCodigo(), nome: "Maria Silva",idade:30, altura: 1,65,peso: 60},
  {id: gerarCodigo(), nome: "Maria Silva",idade:30, altura: 1,65,peso: 60},
];

const tabelaPessoas = document.getElenentById("tabela-pessoas");


function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = pessoa.id;

  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(pessoa.altura));
  tr.appendChild(criarCelula(pessoa.peso));

  return tr;
}
function calcularInc(peso, altura) {
    return peso /(altura * altura);
}
function classificarImc(Imc) {
    if (imc < 18.8) return {texto: "Abaixo do peso", class: "abaixo"};
    if (imc < 25) return {texto: "Peso normal", class: "normal"};
    if (imc < 30) return {texto: "Sobrepeso", class: "sobrepeso"};
    if (imc < 35) return {texto: "Obesidade grau I",class: "obesidade"};
    if (imc < 40) return {texto: "Obesidade grau II",class: "obesidade"};
    return { texto: "Obesidade grau III", classe: "obesidade"};
}

function formatar(valor, casas) {
    return valor.toLocalString("pt-BR", {
        mininumFractionDigits: casas,
        maxinumFractionDigits: casas
    });
}

function render(){
  tabelaPessoas,innerHTML = "";

  if (pessoas.length === 0) {
    const tr = doucument.createElement("tr");
    const td = doucument.createElement("td");
    td.colSpan = 7;
    td.classList.add("vazio");
    td.textContent = "Nenhuma pessoas cadastrada ainda.";
    tr.appendChild(td);
    tabelaPessoas.appendChild(tr);
    return;
  }
  pessoas.forEach((pessoa) => {
    tabelaPessoas.appendChild(criarLinha(pessoa));
  });
}