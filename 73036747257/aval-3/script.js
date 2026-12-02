const form = document.getElementById("form-imc");
const inputNome = document.getElementById("nome");
const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const mensagemErro = document.getElementById("mensagem-erro");
const divResultado = document.getElementById("resultado");
const btnLimpar = document.getElementById("btn-limpar");

// Função responsável por classificar o valor do IMC
function classificarIMC(imc) {
  if (imc < 18.5) {
    return {
      classificacao: "Abaixo do peso",
      classeCss: "status-abaixo",
      orientacao: "O peso está abaixo do recomendado para a altura. É importante avaliar a ingestão nutricional."
    };
  } else if (imc < 25) {
    return {
      classificacao: "Peso normal (Eutrofia)",
      classeCss: "status-normal",
      orientacao: "Parabéns! O peso está dentro da faixa considerada saudável para a altura."
    };
  } else if (imc < 30) {
    return {
      classificacao: "Sobrepeso",
      classeCss: "status-sobrepeso",
      orientacao: "Atenção: há acúmulo de peso acima do ideal. Recomenda-se acompanhamento alimentar e exercícios."
    };
  } else if (imc < 35) {
    return {
      classificacao: "Obesidade Grau I",
      classeCss: "status-obesidade",
      orientacao: "Sinal de alerta para a saúde metabólica. Procure orientação médica e nutricional."
    };
  } else if (imc < 40) {
    return {
      classificacao: "Obesidade Grau II (Severa)",
      classeCss: "status-obesidade",
      orientacao: "Risco elevado para doenças associadas. Acompanhamento profissional é fundamental."
    };
  } else {
    return {
      classificacao: "Obesidade Grau III (Mórbida)",
      classeCss: "status-obesidade",
      orientacao: "Risco muito elevado. Recomenda-se avaliação médica especializada com urgência."
    };
  }
}

// Evento de envio do formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();
  mensagemErro.textContent = "";

  const nome = inputNome.value.trim();
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  // Validações básicas
  if (nome.length < 2) {
    mensagemErro.textContent = "Por favor, informe o nome do paciente.";
    return;
  }

  if (isNaN(peso) || peso <= 0 || peso > 500) {
    mensagemErro.textContent = "Informe um peso válido em quilogramas (ex: 70.5).";
    return;
  }

  if (isNaN(altura) || altura <= 0.5 || altura > 2.6) {
    mensagemErro.textContent = "Informe uma altura válida em metros (ex: 1.75).";
    return;
  }

  // Cálculo do IMC: peso dividido pela altura ao quadrado
  const imc = peso / (altura * altura);
  const diag = classificarIMC(imc);

  // Exibição dos dados na tela
  divResultado.className = `resultado ${diag.classeCss}`;
  divResultado.innerHTML = `
    <h2>Paciente: ${nome}</h2>
    <p><strong>Dados informados:</strong> ${peso.toFixed(1)} kg | ${altura.toFixed(2)} m</p>
    <div class="valor-imc">IMC: ${imc.toFixed(2)} kg/m²</div>
    <p><strong>Classificação:</strong> ${diag.classificacao}</p>
    <p>${diag.orientacao}</p>
  `;
});

// Evento para resetar o formulário e esconder o resultado
btnLimpar.addEventListener("click", () => {
  form.reset();
  mensagemErro.textContent = "";
  divResultado.className = "resultado oculto";
  divResultado.innerHTML = "";
  inputNome.focus();
});