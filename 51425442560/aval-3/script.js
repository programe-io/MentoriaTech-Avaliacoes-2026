const form = document.getElementById('formImc');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const peso = Number(document.getElementById('peso').value);
  const altura = Number(document.getElementById('altura').value);

  // Validações
  if (nome.length < 3) {
    mensagem.textContent = 'Digite o nome do paciente!';
    resultado.style.display = 'none';
    return;
  }
  if (!peso || peso <= 0) {
    mensagem.textContent = 'Digite um peso válido!';
    resultado.style.display = 'none';
    return;
  }
  if (!altura || altura <= 0) {
    mensagem.textContent = 'Digite uma altura válida!';
    resultado.style.display = 'none';
    return;
  }

  // Calcular o IMC
  const imc = peso / (altura * altura);

  // Classificação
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

  // Exibir informações
  mensagem.textContent = '';
  resultado.style.display = 'block';
  resultado.innerHTML = `
    <strong>Paciente:</strong> ${nome}<br>
    <strong>Peso:</strong> ${peso} kg | <strong>Altura:</strong> ${altura} m<br>
    <strong>IMC:</strong> ${imc.toFixed(2)}<br>
    <strong>Classificação:</strong> ${classificacao}
  `;
});