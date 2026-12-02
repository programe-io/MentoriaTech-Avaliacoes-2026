function calcularIMC(nome, peso, altura) {
  // Calcula o IMC
  const imc = peso / (altura * altura);
  let classificacao = "";

  // Define a classificação com base no resultado
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  // Exibe as informações
  return `Paciente: ${nome} | IMC: ${imc.toFixed(2)} (${classificacao})`;
}

// Exemplo de uso:
console.log(calcularIMC("Maria", 65, 1.68));