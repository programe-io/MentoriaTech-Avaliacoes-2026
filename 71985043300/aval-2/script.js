// Estrutura inicial de exemplo caso o LocalStorage esteja vazio
const dadosIniciais = [
    { id: 1, parentId: null, nome: 'Documentos', tipo: 'pasta', data: '30/11/2026' },
    { id: 2, parentId: null, nome: 'Imagens', tipo: 'pasta', data: '30/11/2026' },
    { id: 3, parentId: null, nome: 'Notas.txt', tipo: 'texto', conteudo: 'Bem-vindo ao seu gerenciador de arquivos!', tamanho: '42 B', data: '30/11/2026' }
];

let itens = JSON.parse(localStorage.getItem('gerenciador_arquivos')) || dadosIniciais;
let pastaAtualId = null; // null representa a raiz (Início)
let arquivoAbertoId = null;

// Elementos do DOM
const gradeArquivos = document.getElementById('grade-arquivos');
const breadcrumb = document.getElementById('breadcrumb');
const estadoVazio = document.getElementById('estado-vazio');
const inputBusca = document.getElementById('busca');
const modal = document.getElementById('modal-visualizador');

function salvarDados() {
    try {
        localStorage.setItem('gerenciador_arquivos', JSON.stringify(itens));
    } catch (e) {
        alert('Limite de armazenamento do navegador atingido! Exclua alguns arquivos maiores.');
    }
    renderizar();
}

function obterDataAtual() {
    return new Date().toLocaleDateString('pt-BR');
}

function formatarTamanho(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
}

// Navegação entre pastas
function navegarPara(id) {
    pastaAtualId = id;
    inputBusca.value = '';
    renderizar();
}

// Constrói a trilha de navegação (Ex: Início > Documentos > Projetos)
function renderizarBreadcrumb() {
    breadcrumb.innerHTML = '';
    const caminho = [];
    let atualId = pastaAtualId;

    while (atualId !== null) {
        const pasta = itens.find(i => i.id === atualId);
        if (pasta) {
            caminho.unshift(pasta);
            atualId = pasta.parentId;
        } else {
            break;
        }
    }

    // Link para a Raiz
    const spanRaiz = document.createElement('span');
    spanRaiz.textContent = 'Início';
    if (pastaAtualId === null) {
        spanRaiz.classList.add('atual');
    } else {
        spanRaiz.onclick = () => navegarPara(null);
    }
    breadcrumb.appendChild(spanRaiz);

    // Subpastas no caminho
    caminho.forEach((pasta, index) => {
        const separador = document.createTextNode(' / ');
        breadcrumb.appendChild(separador);

        const span = document.createElement('span');
        span.textContent = pasta.nome;
        if (index === caminho.length - 1) {
            span.classList.add('atual');
        } else {
            span.onclick = () => navegarPara(pasta.id);
        }
        breadcrumb.appendChild(span);
    });
}

// Define o ícone de acordo com o tipo do arquivo
function obterIcone(item) {
    if (item.tipo === 'pasta') return '📁';
    if (item.tipo === 'texto') return '📄';
    if (item.mime && item.mime.startsWith('image/')) return '🖼️';
    if (item.mime === 'application/pdf') return '📕';
    if (item.mime && item.mime.startsWith('audio/')) return '🎵';
    if (item.mime && item.mime.startsWith('video/')) return '🎬';
    return '📦';
}

// Renderiza os itens da pasta atual
function renderizar() {
    renderizarBreadcrumb();
    gradeArquivos.innerHTML = '';
    document.getElementById('contador-itens').textContent = `${itens.length} itens no total`;

    const termo = inputBusca.value.toLowerCase();

    // Filtra itens da pasta atual e ordena (pastas primeiro)
    const itensFiltrados = itens
        .filter(item => item.parentId === pastaAtualId && item.nome.toLowerCase().includes(termo))
        .sort((a, b) => {
            if (a.tipo === 'pasta' && b.tipo !== 'pasta') return -1;
            if (a.tipo !== 'pasta' && b.tipo === 'pasta') return 1;
            return a.nome.localeCompare(b.nome);
        });

    if (itensFiltrados.length === 0) {
        estadoVazio.classList.remove('oculto');
        return;
    }

    estadoVazio.classList.add('oculto');

    itensFiltrados.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';

        card.innerHTML = `
            <div class="item-acoes">
                <button class="btn-mini" onclick="renomearItem(event, ${item.id})" title="Renomear">✏️</button>
                <button class="btn-mini excluir" onclick="excluirItem(event, ${item.id})" title="Excluir">🗑️</button>
            </div>
            <div class="item-icone">${obterIcone(item)}</div>
            <div class="item-nome">${item.nome}</div>
            <div class="item-meta">${item.tipo === 'pasta' ? item.data : item.tamanho}</div>
        `;

        // Clique para abrir pasta ou visualizar arquivo
        card.onclick = () => {
            if (item.tipo === 'pasta') {
                navegarPara(item.id);
            } else {
                abrirArquivo(item);
            }
        };

        gradeArquivos.appendChild(card);
    });
}

// Criar Nova Pasta
document.getElementById('btn-nova-pasta').onclick = () => {
    const nome = prompt('Nome da nova pasta:');
    if (!nome || !nome.trim()) return;

    itens.push({
        id: Date.now(),
        parentId: pastaAtualId,
        nome: nome.trim(),
        tipo: 'pasta',
        data: obterDataAtual()
    });
    salvarDados();
};

// Criar Novo Arquivo de Texto
document.getElementById('btn-novo-arquivo').onclick = () => {
    let nome = prompt('Nome do arquivo de texto (Ex: anotacoes.txt):');
    if (!nome || !nome.trim()) return;
    if (!nome.includes('.')) nome += '.txt';

    itens.push({
        id: Date.now(),
        parentId: pastaAtualId,
        nome: nome.trim(),
        tipo: 'texto',
        conteudo: '',
        tamanho: '0 B',
        data: obterDataAtual()
    });
    salvarDados();
};

// Upload de Arquivos Reais do Computador
document.getElementById('input-upload').onchange = (e) => {
    const arquivos = Array.from(e.target.files);
    if (arquivos.length === 0) return;

    arquivos.forEach(arquivo => {
        const reader = new FileReader();
        reader.onload = (evento) => {
            itens.push({
                id: Date.now() + Math.random(),
                parentId: pastaAtualId,
                nome: arquivo.name,
                tipo: 'upload',
                mime: arquivo.type,
                conteudo: evento.target.result, // Base64 DataURL
                tamanho: formatarTamanho(arquivo.size),
                data: obterDataAtual()
            });
            salvarDados();
        };
        reader.readAsDataURL(arquivo);
    });

    e.target.value = ''; // Reseta o input
};

// Renomear Item
function renomearItem(event, id) {
    event.stopPropagation(); // Evita abrir o item ao clicar no botão
    const item = itens.find(i => i.id === id);
    if (!item) return;

    const novoNome = prompt('Novo nome:', item.nome);
    if (novoNome && novoNome.trim()) {
        item.nome = novoNome.trim();
        salvarDados();
    }
}

// Excluir Item (e subitens, caso seja uma pasta)
function excluirItem(event, id) {
    event.stopPropagation();
    const item = itens.find(i => i.id === id);
    if (!item) return;

    if (!confirm(`Deseja realmente excluir "${item.nome}"?`)) return;

    function removerRecursivo(targetId) {
        const filhos = itens.filter(i => i.parentId === targetId);
        filhos.forEach(filho => removerRecursivo(filho.id));
        itens = itens.filter(i => i.id !== targetId);
    }

    removerRecursivo(id);
    salvarDados();
}

// Abrir Arquivo no Modal
function abrirArquivo(item) {
    arquivoAbertoId = item.id;
    document.getElementById('modal-titulo').textContent = item.nome;
    const modalCorpo = document.getElementById('modal-corpo');
    const modalRodape = document.getElementById('modal-rodape');

    modalCorpo.innerHTML = '';
    modalRodape.classList.add('oculto');

    if (item.tipo === 'texto') {
        const textarea = document.createElement('textarea');
        textarea.id = 'editor-texto';
        textarea.value = item.conteudo;
        modalCorpo.appendChild(textarea);
        modalRodape.classList.remove('oculto');
    } else if (item.mime && item.mime.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = item.conteudo;
        modalCorpo.appendChild(img);
    } else if (item.mime === 'application/pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = item.conteudo;
        modalCorpo.appendChild(iframe);
    } else {
        modalCorpo.innerHTML = `
            <div style="text-align:center;">
                <p style="margin-bottom:15px;">Pré-visualização indisponível para este formato.</p>
                <a href="${item.conteudo}" download="${item.nome}" class="btn-primario" style="text-decoration:none; padding:10px 16px; border-radius:6px;">
                    ⬇ Baixar Arquivo
                </a>
            </div>
        `;
    }

    modal.classList.remove('oculto');
}

// Salvar edição de arquivo de texto
document.getElementById('btn-salvar-texto').onclick = () => {
    const item = itens.find(i => i.id === arquivoAbertoId);
    if (!item) return;

    const novoConteudo = document.getElementById('editor-texto').value;
    item.conteudo = novoConteudo;
    item.tamanho = formatarTamanho(new Blob([novoConteudo]).size);
    salvarDados();
    modal.classList.add('oculto');
};

// Fechar Modal
document.getElementById('btn-fechar-modal').onclick = () => {
    modal.classList.add('oculto');
};

// Busca em tempo real
inputBusca.addEventListener('input', renderizar);

// Inicializa o sistema
renderizar();