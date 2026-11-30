// Função para classificar o IMC
function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

// Função principal para calcular e exibir os dados
function calcularIMC(event) {
  event.preventDefault();

  // 1. Receber o Nome, Peso e Altura
  const nome = document.getElementById("nome").value.trim();
  const peso = parseFloat(document.getElementById("peso").value.replace(",", "."));
  const altura = parseFloat(document.getElementById("altura").value.replace(",", "."));
  const resultado = document.getElementById("resultado");

  // Validação simples
  if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultado.innerHTML = "<p>Preencha todos os campos com valores válidos.</p>";
    return;
  }

  // 2. Calcular o IMC
  const imc = peso / (altura * altura);
  const classificacao = classificarIMC(imc);

  // 3. Exibir informações acerca do IMC do Paciente
  resultado.innerHTML = `
    <h3>Resultado do Paciente</h3>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Peso:</strong> ${peso.toFixed(2)} kg | <strong>Altura:</strong> ${altura.toFixed(2)} m</p>
    <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
    <p><strong>Classificação:</strong> ${classificacao}</p>
  `;
}

// Vincula o evento de envio do formulário
document.getElementById("form-imc").addEventListener("submit", calcularIMC);