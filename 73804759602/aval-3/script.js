// Estado da aplicação
let pacientes = [];
let editandoId = null;

// Elementos do DOM
const formAnamnese = document.getElementById('formAnamnese');
const listaPacientes = document.getElementById('listaPacientes');
const msgVazio = document.getElementById('msgVazio');
const busca = document.getElementById('busca');
const filtroTipoSanguineo = document.getElementById('filtroTipoSanguineo');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitulo = document.getElementById('modalTitulo');
const btnFecharModal = document.getElementById('btnFecharModal');
const btnCancelar = document.getElementById('btnCancelar');
const btnSalvar = document.getElementById('btnSalvar');

// Totais
const totalPacientesEl = document.getElementById('totalPacientes');
const consultaHojeEl = document.getElementById('consultaHoje');
const alertasSaudeEl = document.getElementById('alertasSaude');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    carregarPacientes();
    renderizar();
});

// Event Listeners
formAnamnese.addEventListener('submit', salvarPaciente);
busca.addEventListener('input', renderizar);
filtroTipoSanguineo.addEventListener('change', renderizar);
btnFecharModal.addEventListener('click', fecharModal);
btnCancelar.addEventListener('click', fecharModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) fecharModal();
});

// Máscara CPF
document.getElementById('cpf').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 9) {
        value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
    } else if (value.length > 6) {
        value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    } else if (value.length > 3) {
        value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    }
    e.target.value = value;
});

// Máscara telefone
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        if (value.length > 6) {
            value = value.replace(/(\d{2})(\d{5})(\d{1,4})/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/(\d{2})(\d{1,5})/, '($1) $2');
        }
        e.target.value = value;
    });
});

/**
 * Salva um novo paciente ou atualiza existente
 */
function salvarPaciente(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const dataNasc = document.getElementById('dataNasc').value;
    const genero = document.getElementById('genero').value;
    const tipoSanguineo = document.getElementById('tipoSanguineo').value;
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();
    const endereco = document.getElementById('endereco').value.trim();

    // Contato de emergência
    const contatoNome = document.getElementById('contatoNome').value.trim();
    const contatoTelefone = document.getElementById('contatoTelefone').value.trim();
    const contatoParentesco = document.getElementById('contatoParentesco').value.trim();

    // Saúde
    const doencas = Array.from(
        document.querySelectorAll('input[name="doencas"]:checked')
    ).map(cb => cb.value);
    const alergias = document.getElementById('alergias').value.trim();
    const medicamentos = document.getElementById('medicamentos').value.trim();
    const cirurgias = document.getElementById('cirurgias').value.trim();
    const observacoes = document.getElementById('observacoes').value.trim();

    // Validações
    if (!nome || !cpf || !dataNasc) {
        alert('Preencha os campos obrigatórios: Nome, CPF e Data de Nascimento.');
        return;
    }

    // Verificar CPF duplicado (exceto ao editar o próprio)
    const cpfDuplicado = pacientes.find(
        p => p.cpf === cpf && p.id !== editandoId
    );
    if (cpfDuplicado) {
        alert('Já existe um paciente cadastrado com este CPF.');
        return;
    }

    const dados = {
        nome, cpf, dataNasc, genero, tipoSanguineo, telefone,
        email, endereco, contatoNome, contatoTelefone, contatoParentesco,
        doencas, alergias, medicamentos, cirurgias, observacoes
    };

    if (editandoId !== null) {
        const indice = pacientes.findIndex(p => p.id === editandoId);
        if (indice !== -1) {
            pacientes[indice] = { ...pacientes[indice], ...dados };
        }
    } else {
        pacientes.push({
            id: Date.now(),
            ...dados,
            criadoEm: new Date().toISOString()
        });
    }

    salvarNoLocalStorage();
    fecharModal();
    renderizar();
}

/**
 * Renderiza a lista de pacientes
 */
function renderizar() {
    const termo = busca.value.toLowerCase().trim();
    const tipoSang = filtroTipoSanguineo.value;

    let filtrados = pacientes.filter(paciente => {
        const coincideNome = paciente.nome.toLowerCase().includes(termo);
        const coincideCpf = paciente.cpf.includes(termo);
        const coincideTipo = !tipoSang || paciente.tipoSanguineo === tipoSang;
        return (coincideNome || coincideCpf) && coincideTipo;
    });

    listaPacientes.innerHTML = '';

    if (filtrados.length === 0) {
        msgVazio.style.display = 'block';
    } else {
        msgVazio.style.display = 'none';
    }

    filtrados.forEach(paciente => {
        const initials = getIniciais(paciente.nome);
        const idade = calcularIdade(paciente.dataNasc);
        const temAlergias = paciente.alergias && paciente.alergias.trim() !== '';
        const temDoencas = paciente.doencas && paciente.doencas.length > 0;

        const card = document.createElement('div');
        card.className = 'paciente-card';
        card.innerHTML = `
            <div class="paciente-avatar">${escapeHtml(initials)}</div>
            <div class="paciente-info">
                <div class="paciente-nome">${escapeHtml(paciente.nome)}</div>
                <div class="paciente-detalhes">
                    <span class="paciente-detalhe">📅 ${idade} anos</span>
                    ${paciente.genero ? `<span class="paciente-detalhe">👤 ${escapeHtml(paciente.genero)}</span>` : ''}
                    ${paciente.tipoSanguineo ? `<span class="paciente-detalhe">🩸 ${escapeHtml(paciente.tipoSanguineo)}</span>` : ''}
                    ${paciente.telefone ? `<span class="paciente-detalhe">📞 ${escapeHtml(paciente.telefone)}</span>` : ''}
                </div>
                <div class="paciente-tags">
                    ${temAlergias ? '<span class="tag tag-alergia">⚠️ Alergias</span>' : ''}
                    ${temDoencas ? '<span class="tag tag-doenca">🏥 Doenças Crônicas</span>' : ''}
                </div>
                <div class="paciente-detalhe-extra">CPF: ${escapeHtml(paciente.cpf)}</div>
            </div>
            <div class="paciente-acoes">
                <button class="btn-icone" onclick="verDetalhes(${paciente.id})" title="Ver detalhes">👁️</button>
                <button class="btn-icone" onclick="editarPaciente(${paciente.id})" title="Editar">✏️</button>
                <button class="btn-icone excluir" onclick="removerPaciente(${paciente.id})" title="Excluir">🗑️</button>
            </div>
        `;

        listaPacientes.appendChild(card);
    });

    atualizarResumo();
}

/**
 * Abre o modal em modo de visualização de detalhes
 */
function verDetalhes(id) {
    const paciente = pacientes.find(p => p.id === id);
    if (!paciente) return;

    const idade = calcularIdade(paciente.dataNasc);
    let html = `
        <h3 style="margin-bottom:15px;color:#4a6fa5;">📋 Ficha Completa</h3>
        <div style="display:grid;gap:12px;">
            <div><strong>Nome:</strong> ${escapeHtml(paciente.nome)}</div>
            <div><strong>CPF:</strong> ${escapeHtml(paciente.cpf)}</div>
            <div><strong>Data de Nascimento:</strong> ${formatarData(paciente.dataNasc)} (${idade} anos)</div>
            <div><strong>Gênero:</strong> ${escapeHtml(paciente.genero || 'Não informado')}</div>
            <div><strong>Tipo Sanguíneo:</strong> ${escapeHtml(paciente.tipoSanguineo || 'Não informado')}</div>
            <div><strong>Telefone:</strong>