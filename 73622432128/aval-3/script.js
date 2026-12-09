const form = document.querySelector("#form-imc");
const inputPeso = document.querySelector("#peso");
const inputAltura = document.querySelector("#altura");
const divResultado = document.querySelector("#resultado");

/* Funções de Negócio */
function calcularImc(peso, altura) {
  return peso / (altura * altura);
}

function classificarImc(imc) {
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

/* Evento do Formulário */
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (Number.isNaN(peso) || Number.isNaN(altura) || peso <= 0 || altura <= 0) {
    divResultado.className = "resultado erro";
    divResultado.textContent = "Informe valores válidos para peso e altura.";
    return;
  }

  const imc = calcularImc(peso, altura);
  const { texto, classe } = classificarImc(imc);

  divResultado.className = `resultado ${classe}`;
  divResultado.innerHTML = `
    <strong>IMC: ${formatar(imc, 2)}</strong>
    <span>Classificação: ${texto}</span>
  `;
});const form = document.querySelector("#form-imc");
const inputPeso = document.querySelector("#peso");
const inputAltura = document.querySelector("#altura");
const divResultado = document.querySelector("#resultado");

/* Funções de Negócio */
function calcularImc(peso, altura) {
  return peso / (altura * altura);
}

function classificarImc(imc) {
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

/* Evento do Formulário */
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (Number.isNaN(peso) || Number.isNaN(altura) || peso <= 0 || altura <= 0) {
    divResultado.className = "resultado erro";
    divResultado.textContent = "Informe valores válidos para peso e altura.";
    return;
  }

  const imc = calcularImc(peso, altura);
  const { texto, classe } = classificarImc(imc);

  divResultado.className = `resultado ${classe}`;
  divResultado.innerHTML = `
    <strong>IMC: ${formatar(imc, 2)}</strong>
    <span>Classificação: ${texto}</span>
  `;
});