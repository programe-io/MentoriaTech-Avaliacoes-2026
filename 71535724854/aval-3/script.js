const formImc = document.getElementById('form-imc');
const secaoResultado = document.getElementById('resultado');

const resNome = document.getElementById('res-nome');
const resImc = document.getElementById('res-imc');
const resClassificacao = document.getElementById('res-classificacao');

// Função para classificar o IMC de acordo com a tabela padrão
function obterClassificacao(imc) {
  if (imc < 18.5) {
    return { texto: 'Abaixo do peso', classe: 'baixo-peso' };
  } else if (imc < 25) {
    return { texto: 'Peso normal', classe: 'peso-normal' };
  } else if (imc < 30) {
    return { texto: 'Sobrepeso', classe: 'sobrepeso' };
  } else if (imc < 35) {
    return { texto: 'Obesidade Grau I', classe: 'obesidade' };
  } else if (imc < 40) {
    return { texto: 'Obesidade Grau II', classe: 'obesidade' };
  } else {
    return { texto: 'Obesidade Grau III (Mórbida)', classe: 'obesidade' };
  }
}

formImc.addEventListener('submit', function (evento) {
  evento.preventDefault();

  // 1. Receber Nome, Peso e Altura
  const nome = document.getElementById('nome').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    alert('Por favor, preencha todos os campos com valores válidos.');
    return;
  }

  // 2. Calcular o IMC: peso / (altura * altura)
  const imc = peso / (altura * altura);
  const info = obterClassificacao(imc);

  // 3. Exibir informações acerca do IMC do Paciente
  resNome.textContent = nome;
  resImc.textContent = imc.toFixed(2).replace('.', ',');
  resClassificacao.textContent = info.texto;
  resClassificacao.className = info.classe;

  secaoResultado.classList.remove('oculto');
});
