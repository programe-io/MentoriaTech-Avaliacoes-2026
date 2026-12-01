
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function salvarPosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function publicarPost() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (nome === "" || texto === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const novoPost = {
        id: Date.now(),
        nome: nome,
        texto: texto,
        curtidas: 0,
        comentarios: []
    };

    posts.unshift(novoPost);

    salvarPosts();
    mostrarPosts();

    document.getElementById("texto").value = "";
}

function curtirPost(id) {
    const post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvarPosts();
        mostrarPosts();
    }
}

function excluirPost(id) {
    if (confirm("Deseja excluir esta publicação?")) {
        posts = posts.filter(p => p.id !== id);
        salvarPosts();
        mostrarPosts();
    }
}

function comentarPost(id) {
    const campo = document.getElementById("comentario-" + id);
    const comentario = campo.value.trim();

    if (comentario === "") {
        alert("Digite um comentário!");
        return;
    }

    const post = posts.find(p => p.id === id);

    if (post) {
        post.comentarios.push(comentario);
        salvarPosts();
        mostrarPosts();
    }
}

function mostrarPosts() {
    const container = document.getElementById("posts");

    container.innerHTML = "";

    if (posts.length === 0) {
        container.innerHTML = "<p>Nenhuma publicação ainda. Seja o primeiro!</p>";
        return;
    }

    posts.forEach(post => {
        const elemento = document.createElement("article");
        elemento.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "👤 " + post.nome;

        const texto = document.createElement("p");
        texto.textContent = post.texto;

        const curtidas = document.createElement("small");
        curtidas.textContent = "❤️ " + post.curtidas + " curtidas";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️ Curtir";
        botaoCurtir.addEventListener("click", () => curtirPost(post.id));

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "🗑️ Excluir";
        botaoExcluir.className = "excluir";
        botaoExcluir.addEventListener("click", () => excluirPost(post.id));

        acoes.append(botaoCurtir, botaoExcluir);

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const tituloComentarios = document.createElement("strong");
        tituloComentarios.textContent = "💬 Comentários";

        comentarios.appendChild(tituloComentarios);

        post.comentarios.forEach(comentario => {
            const item = document.createElement("p");
            item.textContent = "• " + comentario;
            comentarios.appendChild(item);
        });

        const campoComentario = document.createElement("input");
        campoComentario.id = "comentario-" + post.id;
        campoComentario.placeholder = "Escreva um comentário...";

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "Comentar";
        botaoComentar.addEventListener("click", () => comentarPost(post.id));

        comentarios.append(campoComentario, botaoComentar);

        elemento.append(
            titulo,
            texto,
            curtidas,
            acoes,
            comentarios
        );

        container.appendChild(elemento);
    });
}

mostrarPosts();
