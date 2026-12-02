// Posts iniciais de exemplo (salvos no navegador usando localStorage)
const postsIniciais = [
    {
        id: 1,
        titulo: "Bem-vindo ao meu novo blog!",
        categoria: "Geral",
        data: "02/12/2026",
        conteudo: "Este é o primeiro artigo do meu blog construído com HTML, CSS e JavaScript puro. Use o botão '+ Novo Post' no topo para adicionar mais textos."
    },
    {
        id: 2,
        titulo: "Por que aprender desenvolvimento web?",
        categoria: "Tecnologia",
        data: "01/12/2026",
        conteudo: "Criar suas próprias páginas na internet dá liberdade total para expressar ideias, montar portfólios e desenvolver aplicações úteis."
    }
];

let posts = JSON.parse(localStorage.getItem('meus_posts')) || postsIniciais;

// Elementos da tela
const listaPostsEl = document.getElementById('lista-posts');
const formContainer = document.getElementById('form-container');
const postForm = document.getElementById('post-form');
const btnNovoPost = document.getElementById('btn-novo-post');
const btnCancelar = document.getElementById('btn-cancelar');
const btnTema = document.getElementById('btn-tema');
const campoBusca = document.getElementById('campo-busca');

// Função para exibir os posts na tela
function renderizarPosts(lista = posts) {
    listaPostsEl.innerHTML = '';

    if (lista.length === 0) {
        listaPostsEl.innerHTML = '<p>Nenhum artigo encontrado.</p>';
        return;
    }

    lista.forEach(post => {
        const artigo = document.createElement('article');
        artigo.classList.add('post-card');
        artigo.innerHTML = `
            <div class="post-meta">
                <span class="categoria-badge">${post.categoria}</span>
                <span>${post.data}</span>
            </div>
            <h3>${post.titulo}</h3>
            <p>${post.conteudo}</p>
        `;
        listaPostsEl.appendChild(artigo);
    });
}

// Abrir e fechar formulário
btnNovoPost.addEventListener('click', () => {
    formContainer.classList.remove('hidden');
});

btnCancelar.addEventListener('click', () => {
    formContainer.classList.add('hidden');
    postForm.reset();
});

// Adicionar novo post
postForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const titulo = document.getElementById('post-titulo').value;
    const categoria = document.getElementById('post-categoria').value;
    const conteudo = document.getElementById('post-conteudo').value;
    const dataAtual = new Date().toLocaleDateString('pt-BR');

    const novoPost = {
        id: Date.now(),
        titulo,
        categoria,
        data: dataAtual,
        conteudo
    };

    posts.unshift(novoPost); // Adiciona no topo
    localStorage.setItem('meus_posts', JSON.stringify(posts)); // Salva no navegador
    
    renderizarPosts();
    postForm.reset();
    formContainer.classList.add('hidden');
});

// Barra de busca em tempo real
campoBusca.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const filtrados = posts.filter(post => 
        post.titulo.toLowerCase().includes(termo) || 
        post.conteudo.toLowerCase().includes(termo) ||
        post.categoria.toLowerCase().includes(termo)
    );
    renderizarPosts(filtrados);
});

// Alternar Modo Escuro
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    btnTema.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
});

// Inicializa o blog
renderizarPosts();