const form = document.getElementById("imc-form");
const resetBtn = document.getElementById("reset-btn");
const errorMessage = document.getElementById("error-message");
const resultSection = document.getElementById("result-section");

const resultPatientName = document.getElementById("result-patient-name");
const resultBadge = document.getElementById("result-badge");
const resultImc = document.getElementById("result-imc");
const resultAnthropometrics = document.getElementById("result-anthropometrics");
const resultDescription = document.getElementById("result-description");
const resultRecommendation = document.getElementById("result-recommendation");
const referenceItems = document.querySelectorAll(".reference-table li");

const IMC_CATEGORIES = [
  {
    key: "underweight",
    min: 0,
    max: 18.49,
    label: "Abaixo do peso",
    badgeClass: "badge--info",
    description:
      "O índice está abaixo da faixa considerada adequada para adultos, o que pode indicar baixo peso corporal ou deficiência nutricional.",
    recommendation:
      "Recomenda-se avaliação médica e nutricional para investigar causas e planejar ganho de peso saudável."
  },
  {
    key: "normal",
    min: 18.5,
    max: 24.99,
    label: "Peso normal",
    badgeClass: "badge--ok",
    description:
      "O índice está dentro da faixa de referência associada a menor risco metabólico em adultos.",
    recommendation:
      "Manter alimentação equilibrada, prática regular de atividade física e acompanhamento preventivo de rotina."
  },
  {
    key: "overweight",
    min: 25.0,
    max: 29.99,
    label: "Sobrepeso",
    badgeClass: "badge--warn",
    description:
      "O índice está acima da faixa normal, sinalizando atenção para o acúmulo de massa corporal.",
    recommendation:
      "Ajustes graduais na alimentação e aumento da atividade física ajudam a reduzir riscos cardiovasculares e metabólicos."
  },
  {
    key: "obesity-1",
    min: 30.0,
    max: 34.99,
    label: "Obesidade Grau I",
    badgeClass: "badge--alert",
    description:
      "O índice caracteriza Obesidade Grau I, elevando a probabilidade de alterações metabólicas como hipertensão e resistência à insulina.",
    recommendation:
      "Procure acompanhamento multiprofissional (médico e nutricionista) para um plano seguro e sustentável."
  },
  {
    key: "obesity-2",
    min: 35.0,
    max: 39.99,
    label: "Obesidade Grau II",
    badgeClass: "badge--alert",
    description:
      "O índice caracteriza Obesidade Grau II, com risco clínico moderado a alto para condições associadas ao excesso de peso.",
    recommendation:
      "Acompanhamento clínico regular e exames de rotina são indicados para monitorar saúde cardiovascular e metabólica."
  },
  {
    key: "obesity-3",
    min: 40.0,
    max: Infinity,
    label: "Obesidade Grau III",
    badgeClass: "badge--alert",
    description:
      "O índice caracteriza Obesidade Grau III, exigindo atenção clínica prioritária para prevenção e manejo de comorbidades.",
    recommendation:
      "Busque suporte médico especializado para definir estratégias individualizadas de cuidado e saúde."
  }
];

/**
 * Converte altura em cm para metros se o usuário digitar um valor >= 3 (ex.: 170 -> 1.70).
 */
function normalizeHeightInMeters(rawHeight) {
  return rawHeight >= 3 ? rawHeight / 100 : rawHeight;
}

function calculateIMC(weightKg, heightMeters) {
  return weightKg / (heightMeters * heightMeters);
}

function getCategoryByIMC(imc) {
  return (
    IMC_CATEGORIES.find((category) => imc >= category.min && imc <= category.max) ||
    IMC_CATEGORIES[IMC_CATEGORIES.length - 1]
  );
}

function showError(message) {
  errorMessage.textContent = message;
  resultSection.classList.add("hidden");
}

function clearError() {
  errorMessage.textContent = "";
}

function highlightReferenceRow(activeKey) {
  referenceItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.category === activeKey);
  });
}

function renderResult({ name, weight, heightMeters, imc, category }) {
  resultPatientName.textContent = name;

  resultBadge.textContent = category.label;
  resultBadge.className = `badge ${category.badgeClass}`;

  resultImc.textContent = imc.toFixed(1).replace(".", ",");
  resultAnthropometrics.textContent = `${weight.toFixed(1).replace(".", ",")} kg · ${heightMeters
    .toFixed(2)
    .replace(".", ",")} m`;

  resultDescription.textContent = category.description;
  resultRecommendation.textContent = `Orientação: ${category.recommendation}`;

  highlightReferenceRow(category.key);
  resultSection.classList.remove("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const name = document.getElementById("patient-name").value.trim();
  const weight = parseFloat(document.getElementById("weight").value);
  const rawHeight = parseFloat(document.getElementById("height").value);

  if (!name) {
    showError("Informe o nome do paciente.");
    return;
  }

  if (Number.isNaN(weight) || weight <= 0 || weight > 500) {
    showError("Informe um peso válido entre 1 kg e 500 kg.");
    return;
  }

  if (Number.isNaN(rawHeight) || rawHeight <= 0 || rawHeight > 250) {
    showError("Informe uma altura válida (ex.: 1.70 em metros ou 170 em centímetros).");
    return;
  }

  const heightMeters = normalizeHeightInMeters(rawHeight);

  if (heightMeters < 0.3 || heightMeters > 2.5) {
    showError("A altura informada está fora do intervalo esperado.");
    return;
  }

  const imc = calculateIMC(weight, heightMeters);
  const category = getCategoryByIMC(imc);

  renderResult({
    name,
    weight,
    heightMeters,
    imc,
    category
  });
});

resetBtn.addEventListener("click", () => {
  clearError();
  resultSection.classList.add("hidden");
  highlightReferenceRow(null);
});