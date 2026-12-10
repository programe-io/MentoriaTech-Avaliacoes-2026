
// ======================================
// HEALTHTECH - CONTROLE DE IMC
// ======================================

// Elementos da página
const form = document.getElementById("imcForm");

const emptyResult = document.getElementById("emptyResult");
const resultContent = document.getElementById("resultContent");

// Calcular IMC
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

// Formatar números
function formatarNumero(valor) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Receber e processar os dados
form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Receber informações
  const nome = document.getElementById("patientName").value.trim();

  const peso = Number(
    document.getElementById("weight").value
  );

  const altura = Number(
    document.getElementById("height").value
  );

  // Validar nome
  if (nome.length < 2) {
    alert("Informe um nome válido!");
    return;
  }

  // Validar peso
  if (!Number.isFinite(peso) || peso <= 0 || peso > 500) {
    alert("Informe um peso válido em quilogramas.");
    return;
  }

  // Validar altura
  if (!Number.isFinite(altura) || altura <= 0 || altura > 2.5) {
    alert("Informe uma altura válida em metros.");
    return;
  }

  // Calcular resultado
  const imc = calcularIMC(peso, altura);

  // Exibir informações
  document.getElementById("resultName").textContent = nome;

  document.getElementById("resultIMC").textContent =
    formatarNumero(imc);

  document.getElementById("resultWeight").textContent =
    formatarNumero(peso) + " kg";

  document.getElementById("resultHeight").textContent =
    formatarNumero(altura) + " m";

  // Orientação sobre interpretação
  document.getElementById("resultMessage").textContent =
    "O resultado é um indicador numérico. Sua interpretação depende de fatores como idade e desenvolvimento. Em adolescentes, a avaliação deve considerar curvas de IMC por idade e sexo, com orientação de um profissional de saúde. O valor isolado não é um diagnóstico.";

  // Mostrar resultado
  emptyResult.hidden = true;
  resultContent.hidden = false;

  // Levar resultado à visualização
  document.querySelector(".result-panel").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });

  console.log("Cálculo realizado:", {
    nome: nome,
    peso: peso,
    altura: altura,
    imc: formatarNumero(imc)
  });
});

// Limpar resultado ao limpar formulário
document.getElementById("clearButton").addEventListener(
  "click",
  function() {
    emptyResult.hidden = false;
    resultContent.hidden = true;
  }
);

// Novo cálculo
document.getElementById("newCalculation").addEventListener(
  "click",
  function() {
    form.reset();

    emptyResult.hidden = false;
    resultContent.hidden = true;

    document.getElementById("patientName").focus();
  }
);

// Mostrar data atual
document.getElementById("currentDate").textContent =
  new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

console.log("HealthTech iniciado com sucesso!");
