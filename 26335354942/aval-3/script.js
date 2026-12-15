
function calcularIMC() {
  const nome = document.getElementById("nome").value.trim();
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);

  const resultado = document.getElementById("resultado");

  // Validar os dados
  if (nome.length < 2) {
    alert("Digite o nome do paciente!");
    return;
  }

  if (peso <= 0 || !Number.isFinite(peso)) {
    alert("Digite um peso válido!");
    return;
  }

  if (altura <= 0 || !Number.isFinite(altura)) {
    alert("Digite uma altura válida!");
    return;
  }

  // Calcular o IMC
  const imc = peso / (altura * altura);

  // Exibir resultado
  resultado.innerHTML = `
    <h2>Resultado do paciente</h2>

    <p><strong>Nome:</strong> ${nome.replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c])}</p>

    <p><strong>Peso:</strong> ${peso} kg</p>

    <p><strong>Altura:</strong> ${altura} m</p>

    <div class="valor">${imc.toFixed(2)}</div>

    <p><strong>Índice de Massa Corporal (IMC)</strong></p>

    <p>
      O resultado representa a relação entre o peso
      e a altura do paciente.
    </p>

    <p>
      <strong>Informação:</strong> O IMC é um indicador
      inicial e precisa ser interpretado considerando
      a idade e outros fatores de saúde.
    </p>
  `;

  resultado.style.display = "block";
}
