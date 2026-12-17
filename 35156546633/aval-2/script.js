const form = document.getElementById("form-pessoa");
const resultado = document.getElementById("resultado");

function classificar(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = Number(document.getElementById("idade").value);
  const altura = Number(document.getElementById("altura").value);
  const peso = Number(document.getElementById("peso").value);
  const imc = peso / (altura * altura);

  resultado.innerHTML =
    "<strong>Paciente:</strong> " + nome + "<br>" +
    "<strong>Idade:</strong> " + idade + " anos<br>" +
    "<strong>Altura:</strong> " + altura.toFixed(2).replace(".", ",") + " m<br>" +
    "<strong>Peso:</strong> " + peso.toFixed(1).replace(".", ",") + " kg<br>" +
    "<strong>IMC:</strong> " + imc.toFixed(1).replace(".", ",") +
    " — " + classificar(imc);
});

document.getElementById("limpar").addEventListener("click", function () {
  form.reset();
  resultado.textContent = "";
});