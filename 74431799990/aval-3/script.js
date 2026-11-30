
// ==========================================
// SISTEMA DE FICHA DE ANAMNESE
// ==========================================

// CARREGAR FICHAS SALVAS
let fichas = JSON.parse(
    localStorage.getItem('fichas_anamnese') || '[]'
);


// ==========================================
// ELEMENTOS DO SISTEMA
// ==========================================

const formulario = document.getElementById('anamnese');


// ==========================================
// SALVAR FICHAS
// ==========================================

function salvarFichas() {

    localStorage.setItem(
        'fichas_anamnese',
        JSON.stringify(fichas)
    );

}


// ==========================================
// CAPTURAR DADOS DO FORMULÁRIO
// ==========================================

function capturarDados() {

    const dados = {};

    const campos = formulario.querySelectorAll(
        'input, select, textarea'
    );

    campos.forEach((campo, indice) => {

        if (!campo.name && !campo.id && !campo.type.includes('radio')) {
            dados['campo_' + indice] = campo.value;
            return;
        }

        if (campo.type === 'radio') {

            if (campo.checked) {
                dados[campo.name] = campo.value;
            }

        } else if (campo.type === 'checkbox') {

            dados['checkbox_' + indice] = campo.checked;

        } else if (campo.id !== 'dataAvaliacao') {

            dados[campo.id || campo.name] = campo.value;

        }

    });

    return dados;

}


// ==========================================
// PREENCHER FORMULÁRIO
// ==========================================

function preencherFormulario(dados) {

    formulario.reset();

    const campos = formulario.querySelectorAll(
        'input, select, textarea'
    );

    campos.forEach((campo, indice) => {

        if (campo.type === 'radio') {

            campo.checked =
                dados[campo.name] === campo.value;

        } else if (campo.type === 'checkbox') {

            campo.checked =
                dados['checkbox_' + indice] || false;

        } else if (campo.id !== 'dataAvaliacao') {

            const chave = campo.id || campo.name;

            if (dados[chave] !== undefined) {
                campo.value = dados[chave];
            }

            if (!campo.id && !campo.name) {
                campo.value = dados['campo_' + indice] || '';
            }

        }

    });

}


// ==========================================
// CADASTRAR NOVA ANAMNESE
// ==========================================

formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    const dados = capturarDados();

    const ficha = {

        id: String(Date.now()),

        paciente: dados.nome || 'Paciente sem nome',

        data: new Date().toLocaleDateString('pt-BR'),

        dados: dados

    };

    fichas.push(ficha);

    salvarFichas();

    alert('Anamnese salva com sucesso!');

    formulario.reset();

    document.getElementById('dataAvaliacao').value =
        new Date().toISOString().split('T')[0];

    atualizarLista();

});


// ==========================================
// LISTAR ANAMNESES
// ==========================================

function atualizarLista() {

    const lista = document.getElementById('listaAnamneses');

    if (!lista) return;

    if (fichas.length === 0) {

        lista.innerHTML =
            '<p>Nenhuma anamnese cadastrada.</p>';

        return;

    }

    lista.innerHTML = fichas.map(ficha => `

        <div class="ficha-item">

            <div>
                <strong>${escapar(ficha.paciente)}</strong>

                <p>Data: ${escapar(ficha.data)}</p>
            </div>

            <div class="acoes">

                <button type="button"
                    onclick="consultarFicha('${ficha.id}')">
                    Consultar
                </button>

                <button type="button"
                    onclick="editarFicha('${ficha.id}')">
                    Editar
                </button>

                <button type="button"
                    onclick="excluirFicha('${ficha.id}')">
                    Excluir
                </button>

            </div>

        </div>

    `).join('');

}


// ==========================================
// PROTEGER TEXTOS EXIBIDOS
// ==========================================

function escapar(texto) {

    return String(texto).replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[caractere]));

}


// ==========================================
// CONSULTAR ANAMNESE
// ==========================================

function consultarFicha(id) {

    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    preencherFormulario(ficha.dados);

    formulario.scrollIntoView({
        behavior: 'smooth'
    });

    alert('Anamnese carregada para consulta.');

}


// ==========================================
// EDITAR ANAMNESE
// ==========================================

function editarFicha(id) {

    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    preencherFormulario(ficha.dados);

    formulario.dataset.editando = id;

    formulario.scrollIntoView({
        behavior: 'smooth'
    });

    alert('Edite os dados e salve novamente.');

}


// ==========================================
// EXCLUIR ANAMNESE
// ==========================================

function excluirFicha(id) {

    const confirmar = confirm(
        'Deseja realmente excluir esta anamnese?'
    );

    if (!confirmar) return;

    fichas = fichas.filter(f => f.id !== id);

    salvarFichas();

    atualizarLista();

    alert('Anamnese excluída!');

}


// ==========================================
// PESQUISAR PACIENTES
// ==========================================

function pesquisarPaciente() {

    const campo = document.getElementById('pesquisaPaciente');

    if (!campo) return;

    const termo = campo.value.toLowerCase();

    const resultado = fichas.filter(f =>
        f.paciente.toLowerCase().includes(termo)
    );

    const lista = document.getElementById('listaAnamneses');

    if (!lista) return;

    lista.innerHTML = resultado.map(ficha => `

        <div class="ficha-item">

            <div>
                <strong>${escapar(ficha.paciente)}</strong>
                <p>Data: ${escapar(ficha.data)}</p>
            </div>

            <div class="acoes">

                <button type="button"
                    onclick="consultarFicha('${ficha.id}')">
                    Consultar
                </button>

                <button type="button"
                    onclick="editarFicha('${ficha.id}')">
                    Editar
                </button>

                <button type="button"
                    onclick="excluirFicha('${ficha.id}')">
                    Excluir
                </button>

            </div>

        </div>

    `).join('');

}


// ==========================================
// EXPORTAR DADOS JSON
// ==========================================

function exportarBackup() {

    const arquivo = new Blob(
        [JSON.stringify(fichas, null, 2)],
        { type: 'application/json' }
    );

    const link = document.createElement('a');

    link.href = URL.createObjectURL(arquivo);

    link.download = 'backup_anamneses.json';

    link.click();

    URL.revokeObjectURL(link.href);

}


// ==========================================
// INICIALIZAR SISTEMA
// ==========================================

document.getElementById('dataAvaliacao').value =
    new Date().toISOString().split('T')[0];

const pesquisa = document.getElementById('pesquisaPaciente');

if (pesquisa) {
    pesquisa.addEventListener('input', pesquisarPaciente);
}

atualizarLista();
