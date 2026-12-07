const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade Grau I";
  if (imc < 40) return "Obesidade Grau II";
  return "Obesidade Grau III (Mórbida)";
}

// 1. Receber o Nome do Paciente
rl.question("Digite o nome do paciente: ", (nome) => {
  // 2. Receber PESO e ALTURA
  rl.question("Digite o peso do paciente (em kg, ex: 70.5): ", (pesoInput) => {
    rl.question("Digite a altura do paciente (em metros, ex: 1.75): ", (alturaInput) => {
      const peso = parseFloat(pesoInput.replace(",", "."));
      const altura = parseFloat(alturaInput.replace(",", "."));

      // 3. Calcular o IMC
      const imc = peso / (altura * altura);
      const classificacao = classificarIMC(imc);

      // 4. Exibir informações acerca do IMC do Paciente
      console.log("\n--- Resultado do Controle de IMC ---");
      console.log(`Paciente: ${nome}`);
      console.log(`Peso: ${peso.toFixed(1)} kg`);
      console.log(`Altura: ${altura.toFixed(2)} m`);
      console.log(`IMC: ${imc.toFixed(2)}`);
      console.log(`Classificação: ${classificacao}`);

      rl.close();
    });
  });
});
