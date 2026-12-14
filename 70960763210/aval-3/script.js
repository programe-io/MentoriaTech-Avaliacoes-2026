// ===== Seleção de elementos =====
const form = document.getElementById('anamnesisForm');
const savedList = document.getElementById('savedList');
const btnNovaFicha = document.getElementById('btnNovaFicha');
const modalOverlay = document.createElement('div');
modalOverlay.className = 'modal-overlay';
document.body.appendChild(modalOverlay);

let savedFichas = [];

// ===== Máscaras =====
const cpfInput = document.getElementById('cpf');
const telefoneInput = document.getElementById('telefone');

cpfInput.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  e.target.value = v;
});

telefoneInput.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  if (v.length > 6) {
    v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  } else if (v.length > 2) {
    v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  } else if (v.length > 0) {
    v = `(${v}`;
  }
  e.target.value = v;
});

// ===== Validação =====
function validateForm() {
  let isValid = true;
  const errors = {};

  // Nome
  const nome = form.nome.value.trim();
  if (nome.length < 3) {
    errors.nome = 'Nome deve ter pelo menos 3 caracteres';
    isValid = false;
  }

  // Data de Nascimento (deve ser maior que 10 anos)
  const dataNasc = document.getElementById('dataNascimento').value;
  if (!dataNasc) {
    errors.dataNascimento = 'Data de nascimento é obrigatória';
    isValid = false;
  } else {
    const nascDate = new Date(dataNasc);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascDate.getFullYear();
    const m = hoje.getMonth() - nascDate.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nascDate.getDate())) idade--;
    if (idade < 10) {
      errors.dataNascimento = 'Idade mínima: 10 anos';
      isValid = false;
    }
  }

  // Telefone
  const tel = telefoneInput.value.replace(/\D/g, '');
  if (tel.length < 10) {
    errors.telefone = 'Telefone inválido';
    isValid = false;
  }

  // Aplicar classes de erro
  Object.keys(errors).forEach(field => {
    const input = form[field];
    const errorSpan = document.getElementById(`${field}-error`);
    input.classList.add('error');
    if (errorSpan) errorSpan.textContent = errors[field];
  });

  // Limpar erros sem campos
  document.querySelectorAll('.error').forEach(el => {
    if (!Object.keys(errors).includes(el.name)) {
      el.classList.remove('error');
    }
  });
  document.querySelectorAll('.error-msg').forEach(el => {
    if (!Object.values(errors).includes(el.textContent)) {
      el.textContent = '';
    }
  });

  return isValid;
}

// ===== Coletar dados do formulário =====
function collectFormData() {
  const doencas = Array.from(form.querySelectorAll('input[name="doencas"]:checked'))
    .map(cb => cb.value);

  return {
    id: Date.now(),
    nome: form.nome.value.trim(),
    dataNascimento: document.getElementById('dataNascimento').value,
    cpf: cpfInput.value.trim(),
    telefone: telefoneInput.value.trim(),
    tipoSanguineo: document.getElementById('tipoSanguineo').value,
    peso: document.getElementById('peso').value,
    altura: document.getElementById('altura').value,
    corPele: document.getElementById('corPele').value,
    doencas,
    medicacoes: document.getElementById('medicacoes').value.trim(),
    cirurgias: document.getElementById('cirurgias').value.trim(),
    atividade: form.querySelector('input[name="atividade"]:checked')?.value || 'Não informada',
    observacoes: document.getElementById('observacoes').value.trim(),
    dataCadastro: new Date().toLocaleString('pt-BR')
  };
}

// ===== Renderizar lista de fichas salvas =====
function renderSavedList() {
  savedList.innerHTML = '';

  if (savedFichas.length === 0) {
    savedList.innerHTML = '<li class="empty-msg">Nenhuma ficha salva ainda.</li>';
    return;
  }

  savedFichas.forEach(ficha => {
    const li = document.createElement('li');
    li.className = 'saved-item';

    const info = document.createElement('div');
    info.className = 'saved-item-info';
    info.innerHTML = `
      <h3>${ficha.nome}</h3>
      <span>📅 ${ficha.dataCadastro}</span>
    `;

    const actions = document.createElement('div');
    actions.className = 'saved-item-actions';

    const btnView = document.createElement('button');
    btnView.className = 'btn-view';
    btnView.textContent = 'Ver';
    btnView.addEventListener('click', () => openModal(ficha));

    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-delete';
    btnDelete.textContent = 'Excluir';
    btnDelete.addEventListener('click', () => deleteFicha(ficha.id));

    actions.append(btnView, btnDelete);
    li.append(info, actions);
    savedList.appendChild(li);
  });
}

// ===== Modal de visualização =====
function openModal(ficha) {
  const doencasTexto = ficha.doencas.length > 0 ? ficha.doencas.join(', ') : 'Nenhuma';

  modalOverlay.innerHTML = `
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <h2>📋 Ficha de ${ficha.nome}</h2>

      <div class="modal-field">
        <label>Dados Pessoais</label>
        <p><strong>Nascimento:</strong> ${formatarData(ficha.dataNascimento)}</p>
        <p><strong>CPF:</strong> ${ficha.cpf || 'Não informado'}</p>
        <p><strong>Telefone:</strong> ${ficha.telefone}</p>
      </div>

      <div class="modal-field">
        <label>Informações de Saúde</label>
        <p><strong>Tipo Sanguíneo:</strong> ${ficha.tipoSanguineo || 'Não informado'}</p>
        <p><strong>Peso:</strong> ${ficha.peso ? ficha.peso + ' kg' : 'Não informado'}</p>
        <p><strong>Altura:</strong> ${ficha.altura ? ficha.altura + ' cm' : 'Não informado'}</p>
        <p><strong>Cor/Etnia:</strong> ${ficha.corPele || 'Não informado'}</p>
      </div>

      <div class="modal-field">
        <label>Histórico</label>
        <p><strong>Doenças:</strong> ${doencasTexto}</p>
        <p><strong>Medicamentos:</strong> ${ficha.medicacoes || 'Nenhum'}</p>
        <p><strong>Cirurgias:</strong> ${ficha.cirurgias || 'Nenhuma'}</p>
      </div>

      <div class="modal-field">
        <label>Estilo de Vida</label>
        <p><strong>Atividade Física:</strong> ${ficha.atividade}</p>
        <p><strong>Observações:</strong> ${ficha.observacoes || 'Nenhuma'}</p>
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');

  // Fechar modal
  modalOverlay.querySelector('.modal-close').addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

function closeModal() {
  modalOverlay.classList.remove('active');
}

function formatarData(dataStr) {
  if (!dataStr) return 'Não informada';
  const [ano, mes, dia] = dataStr.split('-');
  return `${dia}/${mes}/${ano}`;
}

// ===== CRUD =====
function saveFicha() {
  if (!validateForm()) return;

  const ficha = collectFormData();
  savedFichas.push(ficha);
  localStorage.setItem('anamnesisFichas', JSON.stringify(savedFichas));
  renderSavedList();
  resetForm();
}

function deleteFicha(id) {
  if (!confirm('Tem certeza que deseja excluir esta ficha?')) return;
  savedFichas = savedFichas.filter(f => f.id !== id);
  localStorage.setItem('anamnesisFichas', JSON.stringify(savedFichas));
  renderSavedList();
}

function resetForm() {
  form.reset();
  document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Event Listeners =====
form.addEventListener('submit', (e) => {
  e.preventDefault();
  saveFicha();
});

btnNovaFicha.addEventListener('click', resetForm);

// ===== Inicialização =====
function loadFichas() {
  const saved = localStorage.getItem('anamnesisFichas');
  if (saved) {
    try {
      savedFichas = JSON.parse(saved);
    } catch {
      savedFichas = [];
    }
  }
  renderSavedList();
}

loadFichas();