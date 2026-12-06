const STORAGE_ANAMNESE = 'anamnesepro_fichas_v1';

let fichas = JSON.parse(localStorage.getItem(STORAGE_ANAMNESE)) || [];

const salvarStorage = () => {
  localStorage.setItem(STORAGE_ANAMNESE, JSON.stringify(fichas));
  document.getElementById('contadorFichas').textContent = fichas.length;
};

const mostrarToast = (mensagem) => {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = mensagem;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// Cálculo automático de idade pela data de nascimento
document.getElementById('dataNascimento').addEventListener('change', (e) => {
  const nasc = new Date(e.target.value);
  if (isNaN(nasc)) {
    document.getElementById('idadePaciente').value = '';
    return;
  }
  const hoje = new Date();
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const mes = hoje.getMonth() - nasc.getMonth();
  if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) {
    idade--;
  }
  document.getElementById('idadePaciente').value = idade >= 0 ? `${idade} anos` : '';
});

// Cálculo automático do IMC (Peso / Altura²)
function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const campoIMC = document.getElementById('imcResultado');

  if (!peso || !altura || altura <= 0) {
    campoIMC.value = '';
    return;
  }

  const imc = peso / (altura * altura);
  let classificacao = '';
  if (imc < 18.5) classificacao = 'Abaixo do peso';
  else if (imc < 25) classificacao = 'Peso normal';
  else if (imc < 30) classificacao = 'Sobrepeso';
  else classificacao = 'Obesidade';

  campoIMC.value = `${imc.toFixed(1)} (${classificacao})`;
}

document.getElementById('peso').addEventListener('input', calcularIMC);
document.getElementById('altura').addEventListener('input', calcularIMC);

// Salvar Ficha de Anamnese
document.getElementById('formAnamnese').addEventListener('submit', (e) => {
  e.preventDefault();

  const idExistente = document.getElementById('fichaId').value;
  const condicoesMarcadas = Array.from(document.querySelectorAll('input[name="condicoes"]:checked'))
    .map(cb => cb.value);

  const dadosFicha = {
    id: idExistente ? Number(idExistente) : Date.now(),
    dataRegistro: new Date().toLocaleDateString('pt-BR'),
    nomePaciente: document.getElementById('nomePaciente').value.trim(),
    dataNascimento: document.getElementById('dataNascimento').value,
    idadePaciente: document.getElementById('idadePaciente').value,
    sexoPaciente: document.getElementById('sexoPaciente').value,
    telefonePaciente: document.getElementById('telefonePaciente').value.trim(),
    profissaoPaciente: document.getElementById('profissaoPaciente').value.trim(),
    queixaPrincipal: document.getElementById('queixaPrincipal').value.trim(),
    historicoDoenca: document.getElementById('historicoDoenca').value.trim(),
    condicoes: condicoesMarcadas,
    alergias: document.getElementById('alergias').value.trim(),
    medicamentos: document.getElementById('medicamentos').value.trim(),
    atividadeFisica: document.getElementById('atividadeFisica').value,
    tabagismo: document.getElementById('tabagismo').value,
    etilismo: document.getElementById('etilismo').value,
    qualidadeSono: document.getElementById('qualidadeSono').value,
    peso: document.getElementById('peso').value,
    altura: document.getElementById('altura').value,
    imcResultado: document.getElementById('imcResultado').value,
    pressaoArterial: document.getElementById('pressaoArterial').value.trim(),
    observacoesGerais: document.getElementById('observacoesGerais').value.trim()
  };

  if (idExistente) {
    const index = fichas.findIndex(f => f.id === Number(idExistente));
    if (index !== -1) fichas[index] = dadosFicha;
    mostrarToast('Ficha atualizada com sucesso!');
  } else {
    fichas.unshift(dadosFicha);
    mostrarToast('Ficha de anamnese salva!');
  }

  salvarStorage();
  renderizarFichas();
});

// Renderizar lista de fichas salvas
function renderizarFichas() {
  const lista = document.getElementById('listaFichas');
  const termo = document.getElementById('buscaPaciente').value.toLowerCase();

  const filtradas = fichas.filter(f =>
    f.nomePaciente.toLowerCase().includes(termo) ||
    f.queixaPrincipal.toLowerCase().includes(termo)
  );

  if (filtradas.length === 0) {
    lista.innerHTML = `<div class="empty-state">Nenhuma ficha de anamnese encontrada.</div>`;
    return;
  }

  lista.innerHTML = filtradas.map(f => `
    <div class="record-card">
      <div class="record-info">
        <h3>${f.nomePaciente} ${f.idadePaciente ? `(${f.idadePaciente})` : ''}</h3>
        <p class="record-meta">
          <strong>Data:</strong> ${f.dataRegistro} • <strong>Tel:</strong> ${f.telefonePaciente}
        </p>
        <p class="record-meta"><strong>Queixa:</strong> ${f.queixaPrincipal}</p>
      </div>
      <div class="record-actions">
        <button class="btn-icon" onclick="carregarFicha(${f.id})">📋 Abrir / Editar</button>
        <button class="btn-icon btn-danger" onclick="excluirFicha(${f.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

// Carregar ficha salva no formulário
window.carregarFicha = (id) => {
  const ficha = fichas.find(f => f.id === id);
  if (!ficha) return;

  document.getElementById('fichaId').value = ficha.id;
  document.getElementById('nomePaciente').value = ficha.nomePaciente;
  document.getElementById('dataNascimento').value = ficha.dataNascimento;
  document.getElementById('idadePaciente').value = ficha.idadePaciente;
  document.getElementById('sexoPaciente').value = ficha.sexoPaciente;
  document.getElementById('telefonePaciente').value = ficha.telefonePaciente;
  document.getElementById('profissaoPaciente').value = ficha.profissaoPaciente;
  document.getElementById('queixaPrincipal').value = ficha.queixaPrincipal;
  document.getElementById('historicoDoenca').value = ficha.historicoDoenca;
  document.getElementById('alergias').value = ficha.alergias;
  document.getElementById('medicamentos').value = ficha.medicamentos;
  document.getElementById('atividadeFisica').value = ficha.atividadeFisica;
  document.getElementById('tabagismo').value = ficha.tabagismo;
  document.getElementById('etilismo').value = ficha.etilismo;
  document.getElementById('qualidadeSono').value = ficha.qualidadeSono;
  document.getElementById('peso').value = ficha.peso;
  document.getElementById('altura').value = ficha.altura;
  document.getElementById('imcResultado').value = ficha.imcResultado;
  document.getElementById('pressaoArterial').value = ficha.pressaoArterial;
  document.getElementById('observacoesGerais').value = ficha.observacoesGerais;

  document.querySelectorAll('input[name="condicoes"]').forEach(cb => {
    cb.checked = ficha.condicoes.includes(cb.value);
  });

  // Alterna para a aba do formulário
  document.querySelector('[data-tab="formulario"]').click();
  mostrarToast(`Ficha de ${ficha.nomePaciente} carregada.`);
};

// Excluir ficha
window.excluirFicha = (id) => {
  const ficha = fichas.find(f => f.id === id);
  if (!ficha) return;

  if (confirm(`Deseja excluir a ficha de "${ficha.nomePaciente}"?`)) {
    fichas = fichas.filter(f => f.id !== id);
    salvarStorage();
    renderizarFichas();
    mostrarToast('Ficha excluída.');
  }
};

// Limpar formulário para nova ficha
function resetarFormulario() {
  document.getElementById('formAnamnese').reset();
  document.getElementById('fichaId').value = '';
  document.getElementById('idadePaciente').value = '';
  document.getElementById('imcResultado').value = '';
}

document.getElementById('btnNovaFicha').addEventListener('click', () => {
  resetarFormulario();
  document.querySelector('[data-tab="formulario"]').click();
  mostrarToast('Pronto para nova ficha.');
});

document.getElementById('btnLimparForm').addEventListener('click', () => {
  setTimeout(resetarFormulario, 10);
});

// Impressão / Exportar PDF
document.getElementById('btnImprimir').addEventListener('click', () => {
  document.querySelector('[data-tab="formulario"]').click();
  document.getElementById('dataAtendimentoPrint').textContent =
    `Data: ${new Date().toLocaleDateString('pt-BR')}`;
  window.print();
});

// Controle das abas
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

document.getElementById('buscaPaciente').addEventListener('input', renderizarFichas);

// Inicialização
salvarStorage();
renderizarFichas();