function calcularIMC() {
  // 1. Pega os valores digitados nos campos
  const nome = document.getElementById('nome').value.trim();
  const peso = Number(document.getElementById('peso').value);
  const altura = Number(document.getElementById('altura').value);
  const divResultado = document.getElementById('resultado');

  // Verifica se os valores são válidos
  if (!nome || peso <= 0 || altura <= 0) {
    alert('Preencha o nome, peso e altura corretamente!');
    return;
  }

  // 2. Realiza o cálculo do IMC: Peso dividido pela Altura ao quadrado
  const imc = peso / (altura * altura);

  // 3. Define a classificação
  let classificacao = '';
  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
  } else if (imc < 25) {
    classificacao = 'Peso normal';
  } else if (imc < 30) {
    classificacao = 'Sobrepeso';
  } else if (imc < 35) {
    classificacao = 'Obesidade grau I';
  } else if (imc < 40) {
    classificacao = 'Obesidade grau II';
  } else {
    classificacao = 'Obesidade grau III';
  }

  // 4. Exibe o resultado na tela
  divResultado.style.display = 'block';
  divResultado.innerHTML = `
    <strong>Paciente:</strong> ${nome}<br>
    <strong>Peso:</strong> ${peso} kg | <strong>Altura:</strong> ${altura} m<br>
    <strong>IMC Calculado:</strong> ${imc.toFixed(2)}<br>
    <strong>Situação:</strong> ${classificacao}
  `;
}
