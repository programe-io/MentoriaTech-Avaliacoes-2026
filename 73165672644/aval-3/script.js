let pacientes = [];

// Função para classificar o IMC
function classificarIMC(imc) {
  if (imc < 18.5) {
    return { texto: 'Abaixo do peso', classe: 'badge-alerta' };
  } else if (imc < 25) {
    return { texto: 'Peso normal', classe: 'badge-normal' };
  } else if (imc < 30) {
    return { texto: 'Sobrepeso', classe: 'badge-alerta' };
  } else if (imc < 35) {
    return { texto: 'Obesidade Grau I', classe: 'badge-perigo' };
  } else if (imc < 40) {
    return { texto: 'Obesidade Grau II', classe: 'badge-perigo' };
  } else {
    return { texto: 'Obesidade Grau III', classe: 'badge-perigo' };
  }
}

const form = document.getElementById('form-imc');

form.addEventListener('submit', function(evento) {
  evento.preventDefault();

  // 1. Receber Nome, Peso e Altura
  const nome = document.getElementById('nome').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (peso <= 0 || altura <= 0) {
    alert('Digite valores válidos para peso e altura!');
    return;
  }

  // 2. Calcular o IMC
  const imc = peso / (altura * altura);
  const classificacao = classificarIMC(imc);

  // Salva na lista de pacientes
  pacientes.push({
    nome,
    peso,
    altura,
    imc,
    classificacao
  });

  // 3. Exibir informações acerca do IMC do Paciente
  const caixaResultado = document.getElementById('resultado-atual');
  const textoResultado = document.getElementById('texto-resultado');

  caixaResultado.style.display = 'block';
  textoResultado.innerHTML = `
    Paciente <strong>${nome}</strong> — IMC: <strong>${imc.toFixed(2).replace('.', ',')}</strong> 
    (<span class="${classificacao.classe}">${classificacao.texto}</span>)
  `;

  form.reset();
  atualizarTabela();
});

function atualizarTabela() {
  const tabela = document.getElementById('lista-pacientes');
  tabela.innerHTML = '';

  pacientes.forEach(p => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${p.nome}</td>
      <td>${p.peso.toFixed(1).replace('.', ',')} kg</td>
      <td>${p.altura.toFixed(2).replace('.', ',')} m</td>
      <td><strong>${p.imc.toFixed(2).replace('.', ',')}</strong></td>
      <td class="${p.classificacao.classe}">${p.classificacao.texto}</td>
    `;
    tabela.appendChild(linha);
  });
}