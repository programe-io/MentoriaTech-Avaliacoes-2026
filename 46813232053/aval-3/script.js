const form = document.getElementById('form-imc');
const divResultado = document.getElementById('resultado');

form.addEventListener('submit', function(evento) {
  // Evita que a página recarregue ao enviar o formulário
  evento.preventDefault();

  // 1. Receber o Nome, Peso e Altura
  const nome = document.getElementById('nome').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  // Validação simples para evitar divisão por zero ou valores inválidos
  if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    alert('Por favor, preencha todos os campos com valores válidos.');
    return;
  }

  // 2. Calcular o IMC
  const imc = peso / (altura * altura);

  // 3. Classificar o IMC
  let classificacao = '';
  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
  } else if (imc < 25) {
    classificacao = 'Peso normal';
  } else if (imc < 30) {
    classificacao = 'Sobrepeso';
  } else if (imc < 35) {
    classificacao = 'Obesidade Grau I';
  } else if (imc < 40) {
    classificacao = 'Obesidade Grau II';
  } else {
    classificacao = 'Obesidade Grau III';
  }

  // 4. Exibir informações acerca do IMC do Paciente
  divResultado.innerHTML = `
    <p><strong>Paciente:</strong> ${nome}</p>
    <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
    <p><strong>Classificação:</strong> ${classificacao}</p>
  `;
  
  divResultado.classList.remove('oculto');
});
