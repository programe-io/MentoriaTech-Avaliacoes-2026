function calcularIMC() {
const peso = parseFloat(document.getElementById('peso').value);
const altura = parseFloat(document.getElementById('altura').value);
const resultadoDiv = document.getElementById('resultado');
const imc = peso / (altura * altura);
resultadoDiv.textContent = `Seu IMC é: ${imc.toFixed(2)}`;
}