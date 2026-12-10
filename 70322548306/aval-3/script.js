const formImc = document.getElementById("formImc");
const divResultado = document.getElementById("resultado");

function classificarIMC(imc) {
  if (imc < 18.5) {
    return {
      classificacao: "Abaixo do peso",
      descricao: "O paciente está abaixo da faixa de peso considerada ideal. Recomenda-se avaliação nutricional.",
      classeCss: "alerta-atencao"
    };
  } else if (imc < 25) {
    return {
      classificacao: "Peso normal (Eutrófico)",
      descricao: "O paciente está dentro da faixa de peso saudável para sua altura.",
      classeCss: "alerta-normal"
    };
  } else if (imc < 30) {
    return {
      classificacao: "Sobrepeso",
      descricao: "O paciente apresenta acúmulo de peso acima do ideal. Atenção aos hábitos alimentares e atividade física.",
      classeCss: "alerta-atencao"
    };
  } else if (imc < 35) {
    return {
      classificacao: "Obesidade Grau I",
      descricao: "Sinal de alerta. Recomenda-se acompanhamento médico e nutricional.",
      classeCss: "alerta-risco"
    };
  } else if (imc < 40) {
    return {
      classificacao: "Obesidade Grau II",
      descricao: "Quadro de obesidade severa. É importante buscar orientação profissional especializada.",
      classeCss: "alerta-risco"
    };
  } else {
    return {
      classificacao: "Obesidade Grau III",
      descricao: "Quadro de obesidade mórbida com alto risco associado. Necessita de acompanhamento médico rigoroso.",
      classeCss: "alerta-risco"
    };
  }
}

formImc.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);

  if (nome.length < 2) {
    alert("Por favor, digite o nome válido do paciente.");
    return;
  }

  if (peso <= 0 || altura <= 0) {
    alert("Peso e altura devem ser valores maiores que zero.");
    return;
  }

  // Cálculo do IMC: Peso / (Altura * Altura)
  const imc = peso / (altura * altura);
  const info = classificarIMC(imc);

  // Limpa classes anteriores e aplica a nova cor de alerta
  divResultado.className = `resultado ${info.classeCss}`;

  divResultado.innerHTML = `
    <p><strong>Paciente:</strong> ${nome}</p>
    <p><strong>Dados:</strong> ${peso.toFixed(1)} kg | ${altura.toFixed(2)} m</p>
    <p class="destaque-imc">IMC: ${imc.toFixed(2).replace('.', ',')}</p>
    <p><strong>Classificação:</strong> ${info.classificacao}</p>
    <p><small>${info.descricao}</small></p>
  `;
});
