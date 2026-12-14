document.getElementById('imc-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  const imc = (peso / (altura * altura)).toFixed(2);
  let classificacao = '';

  if (imc < 18.5) classificacao = 'Abaixo do peso';
  else if (imc < 25) classificacao = 'Peso normal';
  else if (imc < 30) classificacao = 'Sobrepeso';
  else classificacao = 'Obesidade';

  document.getElementById('resultado').innerHTML = 
    `Paciente: ${nome}<br>IMC: ${imc} (${classificacao})`;
});