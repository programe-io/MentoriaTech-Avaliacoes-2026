let pacientes = JSON.parse(localStorage.getItem('pacientes_imc')) || [];

const form = document.getElementById('form-paciente');
const lista = document.getElementById('lista-pacientes');
const cardAtual = document.getElementById('resultado-atual');

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo', obs: 'Atenção à nutrição e ganho de massa saudável.' };
  if (imc < 25) return { texto: 'Peso normal', classe: 'normal', obs: 'Faixa considerada saudável pela OMS.' };
  if (imc < 30) return { texto: 'Sobrepeso', classe: 'sobrepeso', obs: 'Recomenda-se acompanhamento alimentar e exercícios.' };
  return { texto: 'Obesidade', classe: 'obesidade', obs: 'Indicado acompanhamento médico e nutricional.' };
}

function salvarERenderizar() {
  localStorage.setItem('pacientes_imc', JSON.stringify(pacientes));
  renderizarTabela();
}

function renderizarTabela() {
  lista.innerHTML = '';

  pacientes.forEach((p, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${p.nome}</strong></td>
      <td>${p.peso.toFixed(1)} kg</td>
      <td>${p.altura.toFixed(2)} m</td>
      <td><strong>${p.imc.toFixed(2)}</strong></td>
      <td><span class="badge ${p.classe}">${p.classificacao}</span></td>
      <td><button class="btn-excluir" onclick="removerPaciente(${index})">Excluir</button></td>
    `;
    lista.appendChild(tr);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  const imc = peso / (altura * altura);
  const status = classificarIMC(imc);

  const novoPaciente = {
    nome,
    peso,
    altura,
    imc,
    classificacao: status.texto,
    classe: status.classe
  };

  pacientes.unshift(novoPaciente); // Adiciona no topo da lista

  // Exibe resumo detalhado do paciente recém-calculado
  cardAtual.classList.remove('oculto');
  cardAtual.innerHTML = `
    <h3>Resultado de ${nome}</h3>
    <p><strong>Peso:</strong> ${peso.toFixed(1)} kg | <strong>Altura:</strong> ${altura.toFixed(2)} m</p>
    <p><strong>IMC Calculado:</strong> ${imc.toFixed(2)} — <span class="badge ${status.classe}">${status.texto}</span></p>
    <p><em>Orientação geral: ${status.obs}</em></p>
  `;

  form.reset();
  salvarERenderizar();
});

function removerPaciente(index) {
  pacientes.splice(index, 1);
  salvarERenderizar();
}

renderizarTabela();
