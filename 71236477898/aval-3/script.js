// Função para classificar o IMC de acordo com a tabela padrão da OMS
function classificarIMC(imc) {
  if (imc < 18.5) {
    return "Abaixo do peso";
  } else if (imc < 25) {
    return "Peso normal";
  } else if (imc < 30) {
    return "Sobrepeso";
  } else if (imc < 35) {
    return "Obesidade grau I";
  } else if (imc < 40) {
    return "Obesidade grau II";
  } else {
    return "Obesidade grau III (mórbida)";
  }
}

// Função principal para calcular e exibir os dados do paciente
function calcularControleIMC(nome, peso, altura) {
  // Validação básica dos dados de entrada
  if (typeof nome !== "string" || nome.trim() === "") {
    console.error("Erro: informe um nome válido para o paciente.");
    return null;
  }

  if (typeof peso !== "number" || peso <= 0) {
    console.error("Erro: o peso deve ser um número maior que zero (em kg).");
    return null;
  }

  if (typeof altura !== "number" || altura <= 0) {
    console.error("Erro: a altura deve ser um número maior que zero (em metros).");
    return null;
  }

  // Cálculo do IMC: peso / (altura * altura)
  const imc = peso / (altura * altura);
  const classificacao = classificarIMC(imc);

  // Exibição das informações
  console.log("=== Controle de IMC ===");
  console.log(`Paciente: ${nome.trim()}`);
  console.log(`Peso: ${peso.toFixed(1)} kg`);
  console.log(`Altura: ${altura.toFixed(2)} m`);
  console.log(`IMC Calculado: ${imc.toFixed(2)}`);
  console.log(`Classificação: ${classificacao}`);
  console.log("=======================\n");

  return {
    nome: nome.trim(),
    peso,
    altura,
    imc: Number(imc.toFixed(2)),
    classificacao
  };
}

// --- Exemplos de uso ---
calcularControleIMC("Maria Silva", 68, 1.65);
calcularControleIMC("João Souza", 95, 1.75);
calcularControleIMC("", 70, 1.70); // Teste de validação