
// Recupera as publicações salvas no navegador
let posts = JSON.parse(localStorage.getItem("meuBlogPosts")) || [];

// Categoria selecionada
let categoriaAtual = "Todas";

// Elementos HTML
const formulario = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");
const mensagem = document.getElementById("mensagem");

// Salvar publicações
function salvarPosts() {
    localStorage.setItem("meuBlogPosts", JSON.stringify(posts));
}

// Exibir publicações
function mostrarPosts() {
    listaPosts.innerHTML = "";

    const filtrados = posts.filter(post => {
        return categoriaAtual === "Todas" ||
               post.categoria === categoriaAtual;
    });

    if (filtrados.length === 0) {
        listaPosts.textContent = "Nenhuma publicação encontrada.";
        return;
    }

    filtrados.forEach(post => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const informacoes = document.createElement("p");
        informacoes.className = "informacoes";
        informacoes.textContent =
            "Por " + post.autor +
            " | " + post.categoria +
            " | " + post.data;

        const texto = document.createElement("p");
        texto.className = "texto";
        texto.textContent = post.conteudo;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        // Botão curtir
        const curtir = document.createElement("button");
        curtir.textContent = "❤️ Curtir (" + post.curtidas + ")";

        curtir.addEventListener("click", function() {
            curtirPost(post.id);
        });

        // Botão excluir
        const excluir = document.createElement("button");
        excluir.textContent = "🗑️ Excluir";
        excluir.className = "excluir";

        excluir.addEventListener("click", function() {
            excluirPost(post.id);
        });

        acoes.appendChild(curtir);
        acoes.appendChild(excluir);

        artigo.appendChild(titulo);
        artigo.appendChild(informacoes);
        artigo.appendChild(texto);
        artigo.appendChild(acoes);

        listaPosts.appendChild(artigo);
    });
}

// Cadastrar nova publicação
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const categoria = document.getElementById("categoria").value;
    const conteudo = document.getElementById("conteudo").value.trim();

    if (!titulo || !autor || !categoria || !conteudo) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    const novaPublicacao = {
        id: Date.now(),
        titulo: titulo,
        autor: autor,
        categoria: categoria,
        conteudo: conteudo,
        curtidas: 0,
        data: new Date().toLocaleDateString("pt-BR")
    };

    posts.unshift(novaPublicacao);

    salvarPosts();
    mostrarPosts();

    formulario.reset();

    mensagem.textContent = "✅ Publicação cadastrada com sucesso!";

    setTimeout(function() {
        mensagem.textContent = "";
    }, 3000);
});

// Curtir publicação
function curtirPost(id) {
    const post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvarPosts();
        mostrarPosts();
    }
}

// Excluir publicação
function excluirPost(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta publicação?"
    );

    if (confirmar) {
        posts = posts.filter(post => post.id !== id);

        salvarPosts();
        mostrarPosts();
    }
}

// Filtrar publicações por categoria
const botoesFiltro = document.querySelectorAll(".filtro");

botoesFiltro.forEach(botao => {
    botao.addEventListener("click", function() {

        categoriaAtual = this.dataset.categoria;

        botoesFiltro.forEach(b => {
            b.classList.remove("ativo");
        });

        this.classList.add("ativo");

        mostrarPosts();
    });
});

// Inicialização do blog
mostrarPosts();
