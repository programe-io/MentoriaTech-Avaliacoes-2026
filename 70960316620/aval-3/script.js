// ===========================
// Dados e Estado
// ===========================
let fichas = JSON.parse(localStorage.getItem('fichas') || '[]');

// ===========================
// Máscaras de Input
// ===========================
function mascaraCPF(el) {
  let v = el.value.replace(/\D/g, '').slice(0, 11);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  el.value = v;
}

function mascaraTel(el, maxLen) {
  let v = el.value.replace(/\D/g, '').slice(0, maxLen || 11);
  v = v.replace(/(\d{2})(\d)/, '($1) $2');
  v = v.replace(/(\d{5})(\d)/, '$1-$2');
  el.value = v;
}

function mascaraCEP(el) {
  let v = el.value.replace(/\D/g, '').slice(0, 8);
  v = v.replace(/(\d{5})(\d)/, '$1-$2');
  el.value = v;
}

// Aplicar máscaras nos inputs
document.getElementById('cpf').addEventListener('input', function() { mascaraCPF(this); });
document.getElementById('telefone').addEventListener('input', function() { mascaraTel(this, 15); });
document.getElementById('emerg-tel').addEventListener('input', function() { mascaraTel(this, 15); });
document.getElementById('cep').addEventListener('input', function() { mascaraCEP(this); });

// ===========================
// Busca CEP (ViaCEP API)
// ===========================
document.getElementById('cep').addEventListener('blur', async function() {
  const cep = this.value.replace(/\D/g, '');
  if (cep.length !== 8) return;

  try {
    const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await resp.json();
    if (!data.erro) {
      document.getElementById('rua').value = data.logradouro || '';
      document.getElementById('bairro').value = data.bairro || '';
      document.getElementById('cidade').value = data.localidade || '';
      document.getElementById('estado').value = data.uf || '';
      document.getElementById('numero').focus();
    }
  } catch (e) {
    console.log('Erro ao buscar CEP:', e);
  }
});

// ===========================
// Coletar Dados do Formulário
// ===========================
function coletarDados() {
  const doencas = [];
  if (document.getElementById('diabetes').checked) doencas.push('Diabetes');
  if (document.getElementById('hipertensao').checked) doencas.push('Hipertensão');
  if (document.getElementById('asma').checked) doencas.push('Asma');
  if (document.getElementById('cardiopatia').checked) doencas.push('Cardiopatia');
  if (document.getElementById('aler gias').checked) doencas.push('Alergias');
  if (document.getElementById('epilepsia').checked) doencas.push('Epilepsia');
  if (document.getElementById('nenhuma').checked) doencas.push('Nenhuma');

  return {
    id: Date.now(),
    dadosPessoais: {
      nome: document.getElementById('nome').value.trim(),
      cpf: document.getElementById('cpf').value.trim(),
      nascimento: document.getElementById('nascimento').value,
      genero: document.getElementById('genero').value,
      telefone: document.getElementById('telefone').value.trim(),
      email: document.getElementById('email').value.trim()
    },
    endereco: {
      cep: document.getElementById('cep').value.trim(),
      rua: document.getElementById('rua').value.trim(),
      numero: document.getElementById('numero').value.trim(),
      bairro: document.getElementById('bairro').value.trim(),
      cidade: document.getElementById('cidade').value.trim(),
      estado: document.getElementById('estado').value
    },
    saude: {
      peso: document.getElementById('peso').value,
      altura: document.getElementById('altura').value,
      tipoSanguineo: document.getElementById('tipo-sanguineo').value,
      doencas,
      obsDoencas: document.getElementById('obs-doencas').value.trim()
    },
    emergencia: {
      nome: document.getElementById('emerg-nome').value.trim(),
      relacao: document.getElementById('emerg-rel').value.trim(),
      telefone: document.getElementById('emerg-tel').value.trim()
    },
    dataCadastro: new Date().toLocaleString('pt-BR')
  };
}

// ===========================
// Validar Dados
// ===========================
function validar(dados) {
  const erros = [];
  if (!dados.dadosPessoais.nome) erros.push('Nome é obrigatório.');
  if (!dados.dadosPessoais.cpf) erros.push('CPF é obrigatório.');
  if (!dados.dadosPessoais.telefone) erros.push('Telefone é obrigatório.');
  if (!dados.endereco.rua) erros.push('Rua é obrigatória.');
  if (!dados.endereco.numero) erros.push('Número é obrigatório.');
  if (!dados.endereco.cidade) erros.push('Cidade é obrigatória.');
  if (!dados.emergencia.nome) erros.push('Nome do contato de emergência é obrigatório.');
  if (!dados.emergencia.telefone) erros.push('Telefone de emergência é obrigatório.');
  return erros;
}

// ===========================
// Salvar Ficha
// ===========================
function salvar() {
  const dados = coletarDados();
  const erros = validar(dados);

  if (erros.length > 0) {
    alert('Corrija os campos obrigatórios:\n' + erros.join('\n'));
    return;
  }

  fichas.push(dados);
  localStorage.setItem('fichas', JSON.stringify(fichas));
  limparFormulario();
  renderizarFichas();
  alert('✅ Ficha salva com sucesso!');
}

// ===========================
// Limpar Formulário
// ===========================
function limparFormulario() {
  document.querySelectorAll('input[type="text"], input[type="email"], input[type="number"], input[type="tel"], textarea').forEach(el => el.value = '');
  document.querySelectorAll('input[type="date"], select').forEach(el => el.selectedIndex = 0);
  document.querySelectorAll('input[type="checkbox"]').forEach(el => el.checked = false);
}

function limpar() {
  if (confirm('Tem certeza que deseja limpar todos os campos?')) {
    limparFormulario();
  }
}

// ===========================
// Exportar para PDF (impressão)
// ===========================
function exportar() {
  window.print();
}

// ===========================
// Renderizar Lista de Fichas
// ===========================
function renderizarFichas() {
  const container = document.getElementById('lista-fichas');
  const vazio = document.getElementById('vazio-fichas');

  if (fichas.length === 0) {
    container.innerHTML = '';
    container.appendChild(vazio);
    vazio.style.display = 'block';
    return;
  }

  vazio.style.display = 'none';

  container.innerHTML = fichas.map((f, i) => `
    <div class="ficha-item">
      <div class="ficha-info">
        <div class="nome">${f.dadosPessoais.nome || 'Sem nome'}</div>
        <div class="data">${f.dataCadastro}</div>
      </div>
      <div class="ficha-actions">
        <button class="btn-view" onclick="verFicha(${i})">👁️ Ver</button>
        <button class="btn-edit" onclick="editarFicha(${i})">✏️ Editar</button>
        <button class="btn-delete" onclick="deletarFicha(${i})">🗑️</button>
      </div>
    </div>
  `).join('');
}

// ===========================
// Ver Ficha (modal simples)
// ===========================
function verFicha(i) {
  const f = fichas[i];
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,.5); display: flex; align-items: center;
    justify-content: center; z-index: 999; padding: 20px;
  `;

  modal.innerHTML = `
    <div style="background:#fff; border-radius:12px; padding:28px; max-width:600px; width:100%; max-height:80vh; overflow-y:auto; position:relative;">
      <button onclick="this.parentElement.parentElement.remove()" style="position:absolute; top:12px; right:16px; border:none; background:none; font-size:1.4rem; cursor:pointer; color:#999;">✕</button>
      <h2 style="margin-bottom:16px; color:#16213e;">📋 ${f.dadosPessoais.nome}</h2>
      <div style="font-size:.9rem; line-height:1.8; color:#333;"></div>
    </div>
  `;

  const content = modal.querySelector('div:last-child');
  content.innerHTML += `
    <p><strong>CPF:</strong> ${f.dadosPessoais.cpf}</p>
    <p><strong>Nascimento:</strong> ${formatarData(f.dadosPessoais.nascimento)}</p>
    <p><strong>Gênero:</strong> ${f.dadosPessoais.genero || '—'}</p>
    <p><strong>Telefone:</strong> ${f.dadosPessoais.telefone}</p>
    <p><strong>Email:</strong> ${f.dadosPessoais.email || '—'}</p>
    <hr style="margin:12px 0; border:none; border-top:1px solid #eee;">
    <p><strong>Endereço:</strong> ${f.endereco.rua}, ${f.endereco.numero} - ${f.endereco.bairro}, ${f.endereco.cidade}/${f.endereco.estado} - CEP: ${f.endereco.cep}</p>
    <hr style="margin:12px 0; border:none; border-top:1px solid #eee;">
    <p><strong>Peso:</strong> ${f.saude.peso || '—'} kg</p>
    <p><strong>Altura:</strong> ${f.saude.altura || '—'} cm</p>
    <p><strong>Tipo Sanguíneo:</strong> ${f.saude.tipoSanguineo || '—'}</p>
    <p><strong>Doenças:</strong> ${f.saude.doencas.length ? f.saude.doencas.join(', ') : 'Nenhuma'}</p>
    ${f.saude.obsDoencas ? `<p><strong>Observações:</strong> ${f.saude.obsDoencas}</p>` : ''}
    <hr style="margin:12px 0; border:none; border-top:1px solid #eee;">
    <p><strong>Emergência:</strong> ${f.emergencia.nome} (${f.emergencia.relacao}) - ${f.emergencia.telefone}</p>
    <hr style="margin:12px 0; border:none; border-top:1px solid #eee;">
    <p style="font-size:.78rem; color:#999;">Cadastrado em: ${f.dataCadastro}</p>
  `;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
}

function formatarData(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

// ===========================
// Editar Ficha
// ===========================
function editarFicha(i) {
  const f = fichas[i];

  // Preencher formulário com dados da ficha
  document.getElementById('nome').value = f.dadosPessoais.nome || '';
  document.getElementById('cpf').value = f.dadosPessoais.cpf || '';
  document.getElementById('nascimento').value = f.dadosPessoais.nascimento || '';
  document.getElementById('genero').value = f.dadosPessoais.genero || '';
  document.getElementById('telefone').value = f.dadosPessoais.telefone || '';
  document.getElementById('email').value = f.dadosPessoais.email || '';

  document.getElementById('cep').value = f.endereco.cep || '';
  document.getElementById('rua').value = f.endereco.rua || '';
  document.getElementById('numero').value = f.endereco.numero || '';
  document.getElementById('bairro').value = f.endereco.bairro || '';
  document.getElementById('cidade').value = f.endereco.cidade || '';
  document.getElementById('estado').value = f.endereco.estado || '';

  document.getElementById('peso').value = f.saude.peso || '';
  document.getElementById('altura').value = f.saude.altura || '';
  document.getElementById('tipo-sanguineo').value = f.saude.tipoSanguineo || '';

  // Reset checkboxes
  document.getElementById('diabetes').checked = f.saude.doencas.includes('Diabetes');
  document.getElementById('hipertensao').checked = f.saude.doencas.includes('Hipertensão');
  document.getElementById('asma').checked = f.saude.doencas.includes('Asma');
  document.getElementById('cardiopatia').checked = f.saude.doencas.includes('Cardiopatia');
  document.getElementById('aler gias').checked = f.saude.doencas.includes('Alergias');
  document.getElementById('epilepsia').checked = f.saude.doencas.includes('Epilepsia');
  document.getElementById('nenhuma').checked = f.saude.doencas.includes('Nenhuma');

  document.getElementById('obs-doencas').value = f.saude.obsDoencas || '';

  document.getElementById('emerg-nome').value = f.emergencia.nome || '';
  document.getElementById('emerg-rel').value = f.emergencia.relacao || '';
  document.getElementById('emerg-tel').value = f.emergencia.telefone || '';

  // Scroll para o topo
  window.scrollTo({ top: 0, behavior: 'smooth' });

  alert(`✏️ Editando ficha de ${f.dadosPessoais.nome}. Faça as alterações e clique em "Salvar Ficha".`);
}

// ===========================
// Deletar Ficha
// ===========================
function deletarFicha(i) {
  const nome = fichas[i].dadosPessoais.nome;
  if (confirm(`Tem certeza que deseja excluir a ficha de "${nome}"?`)) {
    fichas.splice(i, 1);
    localStorage.setItem('fichas', JSON.stringify(fichas));
    renderizarFichas();
  }
}

// ===========================
// Inicializar
// ===========================
renderizarFichas();