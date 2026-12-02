const form = document.getElementById('form-imc');
const inputNome = document.getElementById('nome');
const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');

const msgErro = document.getElementById('mensagem-erro');
const cardResultado = document.getElementById('resultado');
const resPaciente = document.getElementById('res-paciente');
const resImc = document.getElementById('res-imc');
const resClassificacao = document.getElementById('res-classificacao');
const resDescricao = document.getElementById('res-descricao');

function exibirErro(mensagem) {
  msgErro.textContent = mensagem;
  msgErro.classList.remove('oculto');
  cardResultado.classList.add('oculto');
}

function limparErro() {
  msgErro.textContent = '';
  msgErro.classList.add('oculto');
}

function obterInfoIMC(imc) {
  if (imc < 18.5) {
    return {
      classificacao: 'Abaixo do peso',
      classeCss: 'baixo-peso',
      descricao: 'O índice está abaixo da faixa recomendada. É importante avaliar a alimentação e consultar um profissional de saúde.'
    };
  } else if (imc < 25) {
    return {
      classificacao: 'Peso normal',
      classeCss: 'peso-normal',
      descricao: 'O índice está dentro da faixa considerada saudável para a altura informada.'
    };
  } else if (imc < 30) {
    return {
      classificacao: 'Sobrepeso',
      classeCss: 'sobrepeso',
      descricao: 'O índice indica peso acima da faixa recomendada. Hábitos equilibrados e acompanhamento médico podem ajudar.'
    };
  } else if (imc < 35) {
    return {
      classificacao: 'Obesidade Grau I',
      classeCss: 'obesidade',
      descricao: 'O índice aponta obesidade grau I, aumentando o risco para condições metabólicas e cardiovasculares.'
    };
  } else if (imc < 40) {
    return {
      classificacao: 'Obesidade Grau II',
      classeCss: 'obesidade',
      descricao: 'O índice aponta obesidade grau II. Recomenda-se avaliação e acompanhamento multiprofissional de saúde.'
    };
  } else {
    return {
      classificacao: 'Obesidade Grau III',
      classeCss: 'obesidade',
      descricao: 'O índice aponta obesidade grau III, exigindo atenção e acompanhamento médico especializado.'
    };
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = inputNome.value.trim();
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  // Validações
  if (nome.length < 2) {
    exibirErro('Por favor, informe um nome válido para o paciente.');
    return;
  }

  if (isNaN(peso) || peso <= 0 || peso > 500) {
    exibirErro('Por favor, informe um peso válido em quilogramas.');
    return;
  }

  if (isNaN(altura) || altura < 0.5 || altura > 2.5) {
    exibirErro('Por favor, informe a altura em metros (ex: 1.75).');
    return;
  }

  limparErro();

  // Cálculo do IMC
  const imc = peso / (altura * altura);
  const info = obterInfoIMC(imc);

  // Exibição dos dados
  resPaciente.textContent = `Paciente: ${nome} (${peso.toFixed(1)} kg | ${altura.toFixed(2)} m)`;
  resImc.textContent = imc.toFixed(2);
  
  resClassificacao.textContent = info.classificacao;
  resClassificacao.className = `badge ${info.classeCss}`;
  
  resDescricao.textContent = info.descricao;
  cardResultado.classList.remove('oculto');
});
