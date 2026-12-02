const STORAGE_ANAMNESE = 'fichas_anamnese_parte2_v1';

let fichas = JSON.parse(localStorage.getItem(STORAGE_ANAMNESE)) || [];
let idEmEdicao = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  definirDataHoje();
  renderizarTabela();
});

function definirDataHoje() {
  const hoje = new Date().toISOString().split('T')[0];
  document.getElementById('data-avaliacao').value = hoje;
}

// Cálculo automático de IMC em tempo real
const inputPeso = document.getElementById('antropo-peso');
const inputAltura = document.getElementById('antropo-altura');

[inputPeso, inputAltura].forEach(el => {
  el.addEventListener('input', calcularIMC);
});

function calcularIMC() {
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);
  const resEl = document.getElementById('resultado-imc');
  const classEl = document.getElementById('classificacao-imc');

  if (!peso || !altura || altura <= 0) {
    resEl.textContent = '--';
    classEl.textContent = 'Preencha peso e altura';
    return null;
  }

  const imc = peso / (altura * altura);
  const imcFormatado = imc.toFixed(1);
  let classificacao = '';

  if (imc < 18.5) classificacao = 'Abaixo do peso';
  else if (imc < 25) classificacao = 'Peso normal';
  else if (imc < 30) classificacao = 'Sobrepeso';
  else if (imc < 35) classificacao = 'Obesidade Grau I';
  else if (imc < 40) classificacao = 'Obesidade Grau II';
  else classificacao = 'Obesidade Grau III';

  resEl.textContent = `${imcFormatado} kg/m²`;
  classEl.textContent = classificacao;
  return `${imcFormatado} (${classificacao})`;
}

// Salvar Ficha
document.getElementById('form-anamnese2').addEventListener('submit', function(e) {
  e.preventDefault();

  // Coleta checkboxes marcados
  const condicoesMarcadas = Array.from(document.querySelectorAll('input[name="condicoes"]:checked'))
    .map(cb => cb.value);

  const registro = {
    id: idEmEdicao || Date.now(),
    pacienteNome: document.getElementById('paciente-nome').value.trim(),
    pacienteDoc: document.getElementById('paciente-doc').value.trim(),
    dataAvaliacao: document.getElementById('data-avaliacao').value,
    queixaPrincipal: document.getElementById('queixa-principal').value.trim(),
    condicoes: condicoesMarcadas,
    alergias: document.getElementById('alergias').value.trim() || 'Nega',
    medicamentos: document.getElementById('medicamentos').value.trim() || 'Nega',
    fumo: document.getElementById('habito-fumo').value,
    alcool: document.getElementById('habito-alcool').value,
    atividade: document.getElementById('habito-atividade').value,
    sono: document.getElementById('habito-sono').value,
    pa: document.getElementById('sinal-pa').value.trim(),
    fc: document.getElementById('sinal-fc').value,
    temp: document.getElementById('sinal-temp').value,
    peso: inputPeso.value,
    altura: inputAltura.value,
    imcTexto: calcularIMC() || 'Não informado',
    observacoes: document.getElementById('observacoes-clinicas').value.trim(),
    profissional: document.getElementById('profissional-nome').value.trim()
  };

  if (idEmEdicao) {
    const index = fichas.findIndex(f => f.id === idEmEdicao);
    if (index !== -1) fichas[index] = registro;
    idEmEdicao = null;
  } else {
    fichas.unshift(registro);
  }

  localStorage.setItem(STORAGE_ANAMNESE, JSON.stringify(fichas));
  renderizarTabela();
  alert('Avaliação clínica salva com sucesso!');
});

// Carregar ficha no formulário para visualizar/editar
function carregarFicha(id) {
  const f = fichas.find(item => item.id === id);
  if (!f) return;

  idEmEdicao = f.id;
  document.getElementById('paciente-nome').value = f.pacienteNome;
  document.getElementById('paciente-doc').value = f.pacienteDoc;
  document.getElementById('data-avaliacao').value = f.dataAvaliacao;
  document.getElementById('queixa-principal').value = f.queixaPrincipal;

  // Marca checkboxes correspondentes
  document.querySelectorAll('input[name="condicoes"]').forEach(cb => {
    cb.checked = f.condicoes.includes(cb.value);
  });

  document.getElementById('alergias').value = f.alergias;
  document.getElementById('medicamentos').value = f.medicamentos;
  document.getElementById('habito-fumo').value = f.fumo;
  document.getElementById('habito-alcool').value = f.alcool;
  document.getElementById('habito-atividade').value = f.atividade;
  document.getElementById('habito-sono').value = f.sono;
  document.getElementById('sinal-pa').value = f.pa;
  document.getElementById('sinal-fc').value = f.fc;
  document.getElementById('sinal-temp').value = f.temp;
  inputPeso.value = f.peso;
  inputAltura.value = f.altura;
  calcularIMC();

  document.getElementById('observacoes-clinicas').value = f.observacoes;
  document.getElementById('profissional-nome').value = f.profissional;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Limpar formulário para nova ficha
function novaFicha() {
  idEmEdicao = null;
  document.getElementById('form-anamnese2').reset();
  definirDataHoje();
  calcularIMC();
}

// Excluir ficha
function excluirFicha(id) {
  if (!confirm('Deseja excluir permanentemente esta ficha de anamnese?')) return;
  fichas = fichas.filter(f => f.id !== id);
  localStorage.setItem(STORAGE_ANAMNESE, JSON.stringify(fichas));
  renderizarTabela();
}

// Busca na tabela
document.getElementById('busca-ficha').addEventListener('input', renderizarTabela);

// Renderizar Tabela de Fichas Salvas
function renderizarTabela() {
  const termo = document.getElementById('busca-ficha').value.toLowerCase();
  const tbody = document.getElementById('tabela-fichas');
  tbody.innerHTML = '';

  const filtradas = fichas.filter(f =>
    f.pacienteNome.toLowerCase().includes(termo) ||
    f.pacienteDoc.toLowerCase().includes(termo)
  );

  if (filtradas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#64748b;">Nenhuma ficha registrada.</td></tr>';
    return;
  }

  filtradas.forEach(f => {
    const [ano, mes, dia] = f.dataAvaliacao.split('-');
    const dataBR = `${dia}/${mes}/${ano}`;

    tbody.innerHTML += `
      <tr>
        <td>${dataBR}</td>
        <td><strong>${f.pacienteNome}</strong></td>
        <td>${f.pacienteDoc}</td>
        <td>${f.imcTexto}</td>
        <td>${f.profissional}</td>
        <td>
          <button onclick="carregarFicha(${f.id})" class="btn btn-primario btn-sm">Abrir</button>
          <button onclick="excluirFicha(${f.id})" class="btn btn-perigo btn-sm">Excluir</button>
        </td>
      </tr>
    `;
  });
}