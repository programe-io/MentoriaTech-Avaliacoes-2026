// Artigos iniciais do blog de futsal do Ernandes
let artigos = [
    {
        id: 1,
        titulo: "Sistema 3-1 ou 4-0: Qual funciona melhor na sua equipe?",
        categoria: "Tatica",
        data: "02 Dez 2026",
        curtidas: 14,
        imagem: "https://unsplash.com",
        resumo: "Entenda quando usar um pivô fixo de referência no 3-1 e quando apostar na rotação contínua do 4-0.",
        conteudo: "No futsal, a escolha entre 3-1 e 4-0 depende das características do elenco e do modelo de marcação adversário. O 3-1 cria linhas de passe em profundidade com o pivô segurando a bola e abrindo espaço para os alas. Já o 4-0 mantém todos em constante troca de posição, dificultando referências individuais."
    },
    {
        id: 2,
        titulo: "Domínio de sola e passe curto: como sair da pressão alta",
        categoria: "Fundamentos",
        data: "27 Nov 2026",
        curtidas: 9,
        imagem: "https://unsplash.com",
        resumo: "Exercícios práticos para melhorar o controle orientado com a sola do pé e acelerar a transição.",
        conteudo: "A sola do pé oferece maior estabilidade para travar ou direcionar a bola em quadra reduzida. Treinar o primeiro toque já orientado para o espaço livre, aliado a passes firmes pelo chão, reduz erros na saída de bola sob pressão."
    },
    {
        id: 3,
        titulo: "Resenha de ginásio: o que faz uma pelada de futsal ser inesquecível",
        categoria: "Resenha",
        data: "20 Nov 2026",
        curtidas: 18,
        imagem: "https://unsplash.com",
        resumo: "Viradas nos minutos finais, goleiro improvisado salvando no reflexo e a conversa depois do apito.",
        conteudo: "Nenhuma outra modalidade reúne tanta intensidade em tão pouco espaço. Dos gols de cavadinha às broncas amigáveis na marcação, a resenha de quadra mantém viva a essência do futsal."
    }
];

let categoriaAtiva = "todos";

const listaPosts = document.getElementById("lista-posts");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const formPost = document.getElementById("form-post");
const modal = document.getElementById("modal-artigo");

// Renderizar artigos conforme o filtro selecionado
function renderizarArtigos() {
    listaPosts.innerHTML = "";

    const filtrados = categoriaAtiva === "todos"
        ? artigos
        : artigos.filter(item => item.categoria === categoriaAtiva);

    filtrados.forEach(artigo => {
        const card = document.createElement("article");
        card.className = "post";
        card.innerHTML = `
            <img src="${artigo.imagem}" alt="${artigo.titulo}">
            <div class="post-content">
                <div class="post-meta">${artigo.data} • ${artigo.categoria}</div>
                <h2>${artigo.titulo}</h2>
                <p>${artigo.resumo}</p>
                <div class="acoes-post">
                    <button class="btn-ler" onclick="abrirModal(${artigo.id})">Ler artigo</button>
                    <button class="btn-curtir" onclick="curtirArtigo(${artigo.id})">⚽ Curtir (${artigo.curtidas})</button>
                </div>
            </div>
        `;
        listaPosts.appendChild(card);
    });
}

// Incrementar curtidas do artigo
function curtirArtigo(id) {
    const artigo = artigos.find(item => item.id === id);
    if (artigo) {
        artigo.curtidas += 1;
        renderizarArtigos();
    }
}

// Abrir modal com texto completo
function abrirModal(id) {
    const artigo = artigos.find(item => item.id === id);
    if (!artigo) return;

    document.getElementById("modal-meta").textContent = `${artigo.data} • ${artigo.categoria}`;
    document.getElementById("modal-titulo").textContent = artigo.titulo;
    document.getElementById("modal-texto").textContent = artigo.conteudo;
    modal.style.display = "flex";
}

// Fechar modal
document.getElementById("fechar-modal").addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});

// Eventos dos filtros de categoria
botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach(btn => btn.classList.remove("ativo"));
        botao.classList.add("ativo");
        categoriaAtiva = botao.dataset.categoria;
        renderizarArtigos();
    });
});

// Adicionar novo post pelo formulário
formPost.addEventListener("submit", (e) => {
    e.preventDefault();

    const novoArtigo = {
        id: Date.now(),
        titulo: document.getElementById("titulo").value,
        categoria: document.getElementById("categoria").value,
        data: "02 Dez 2026",
        curtidas: 0,
        imagem: "https://unsplash.com",
        resumo: document.getElementById("resumo").value,
        conteudo: document.getElementById("conteudo").value
    };

    artigos.unshift(novoArtigo);
    renderizarArtigos();
    formPost.reset();
});

// Renderização inicial
renderizarArtigos();
