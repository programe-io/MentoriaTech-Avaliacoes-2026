function calcularIMC() {
  let nome = document.getElementById("nome").value;
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let resultado = document.getElementById("resultado");

  if (!nome || !peso || !altura) {
    resultado.innerHTML = "⚠️ Preencha nome, peso e altura!";
    return;
  }

  let imc = peso / (altura * altura);
  let classificacao = "";

  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 25) classificacao = "Peso normal ✅";
  else if (imc < 30) classificacao = "Sobrepeso";
  else if (imc < 35) classificacao = "Obesidade Grau I";
  else if (imc < 40) classificacao = "Obesidade Grau II";
  else classificacao = "Obesidade Grau III";

  resultado.innerHTML = `Paciente: ${nome}<br>IMC: ${imc.toFixed(2)}<br>${classificacao}`;
}