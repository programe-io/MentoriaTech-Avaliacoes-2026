/* ============================================================
   CALCULADORA DE IMC
   1) recebe nome, peso e altura
   2) calcula o IMC
   3) classifica e exibe as informações
   ============================================================ */

const form      = document.getElementById('formImc');
const campoNome = document.getElementById('nome');
const campoPeso = document.getElementById('peso');
const campoAlt  = document.getElementById('altura');
const erro      = document.getElementById('erro');

const resultado    = document.getElementById('resultado');
const imcNumero    = document.getElementById('imcNumero');
const paciente     = document.getElementById('paciente');
const classificacao= document.getElementById('classificacao');
const marcador     = document.getElementById('marcador');
const marcadorValor= document.getElementById('marcadorValor');
const orientacao   = document.getElementById('orientacao');

/* Formata número no padrão brasileiro (vírgula) */
const decimal = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2
});

/* ---------- CLASSIFICAÇÃO ---------- */

function classificar(imc) {
  if (imc < 18.5) {
    return {
      chave: 'bmi-baixo',
      texto: 'Baixo peso',
      dica: 'O IMC está abaixo da faixa considerada saudável. Vale investigar alimentação, sono e avaliar com um profissional de saúde.'
    };
  }

  if (imc < 25) {
    return {
      chave: 'bmi-normal',
      texto: 'Peso normal',
      dica: 'O IMC está dentro da faixa considerada saudável. Manter alimentação equilibrada e atividade física regular ajuda a permanecer assim.'
    };
  }

  if (imc < 30) {
    return {
      chave: 'bmi-sobrepeso',
      texto: 'Sobrepeso',
      dica: 'O IMC está acima da faixa saudável. Pequenos ajustes na alimentação e na rotina de exercícios já fazem diferença.'
    };
  }

  if (imc < 35) {
    return {
      chave: 'bmi-ob1',
      texto: 'Obesidade grau I',
      dica: 'O IMC indica obesidade grau I. É recomendado acompanhamento nutricional e avaliação médica.'
    };
  }

  if (imc < 40) {
    return {
      chave: 'bmi-ob2',
      texto: 'Obesidade grau II',
      dica: 'O IMC indica obesidade grau II. O acompanhamento com profissional de saúde é importante.'
    };
  }

  return {
    chave: 'bmi-ob3',
    texto: 'Obesidade grau III',
    dica: 'O IMC indica obesidade grau III. Procure acompanhamento médico para uma avaliação completa.'
  };
}

/* ---------- VALIDAÇÃO ---------- */

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
  resultado.hidden = true;
}

function limparErro() {
  erro.hidden = true;
  erro.textContent = '';
}

/* ---------- CÁLCULO ---------- */

form.addEventListener('submit', function (evento) {
  evento.preventDefault();
  limparErro();

  const nome = campoNome.value.trim();
  const peso = Number(campoPeso.value.replace(',', '.'));

  let altura = Number(campoAlt.value.replace(',', '.'));

  if (nome.length < 3) {
    mostrarErro('Informe o nome do paciente (mínimo 3 letras).');
    campoNome.focus();
    return;
  }

  if (!Number.isFinite(peso) || peso <= 0) {
    mostrarErro('Informe um peso válido em quilos (ex.: 68,5).');
    campoPeso.focus();
    return;
  }

  if (!Number.isFinite(altura) || altura <= 0) {
    mostrarErro('Informe uma altura válida (ex.: 1,72).');
    campoAlt.focus();
    return;
  }

  // Se o usuário digitar em centímetros (ex.: 172), converte para metros
  if (altura >= 3) {
    altura = altura / 100;
  }

  if (altura < 0.5 || altura > 2.5) {
    mostrarErro('A altura deve estar entre 0,50 m e 2,50 m.');
    campoAlt.focus();
    return;
  }

  const imc = peso / (altura * altura);
  const faixa = classificar(imc);

  // Preenche os dados na tela
  imcNumero.textContent = decimal.format(imc);
  paciente.textContent = 'Paciente: ' + nome;

  classificacao.textContent = faixa.texto;
  classificacao.className = 'badge-bmi ' + faixa.chave;

  orientacao.textContent = faixa.dica;

  // Posiciona o marcador na escala (faixa visível de 15 a 40)
  let percentual = ((imc - 15) / (40 - 15)) * 100;
  percentual = Math.max(0, Math.min(100, percentual));

  marcador.style.left = percentual + '%';
  marcadorValor.textContent = decimal.format(imc);

  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

/* Ao limpar o formulário, esconde o resultado */
form.addEventListener('reset', function () {
  limparErro();
  resultado.hidden = true;
});
