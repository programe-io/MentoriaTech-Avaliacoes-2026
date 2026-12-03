
// ===================================
// FEED SOCIAL - JAVASCRIPT
// ===================================

// Carregar publicações salvas
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Salvar publicações
function salvarPosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

// Renderizar o feed
function renderizarFeed() {
    const feed = document.getElementById("feed");
    feed.innerHTML = "";

    posts.forEach((post, index) => {
        const card = document.createElement("div");
        card.className = "card";

        const perfil = document.createElement("div");
        perfil.className = "profile";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = post.nome.slice(0, 2).toUpperCase();

        const info = document.createElement("div");
        const nome = document.createElement("strong");
        nome.textContent = post.nome;

        const data = document.createElement("small");
        data.textContent = post.data;

        info.append(nome, document.createElement("br"), data);
        perfil.append(avatar, info);

        const texto = document.createElement("div");
        texto.className = "post";
        texto.textContent = post.texto;

        const actions = document.createElement("div");
        actions.className = "actions";

        const like = document.createElement("button");
        like.textContent = `❤️ Curtir ${post.curtidas}`;
        like.style.color = post.curtido ? "#1877f2" : "#555";

        like.onclick = () => curtirPost(index);

        const comment = document.createElement("button");
        comment.textContent = "💬 Comentar";
        comment.onclick = () => comentarPost(index);

        const excluir = document.createElement("button");
        excluir.textContent = "🗑️ Excluir";
        excluir.onclick = () => excluirPost(index);

        actions.append(like, comment, excluir);

        const comentarios = document.createElement("div");
        comentarios.className = "comments";

        post.comentarios.forEach(comentario => {
            const div = document.createElement("div");
            div.className = "comment";
            div.textContent = comentario;
            comentarios.appendChild(div);
        });

        card.append(perfil, texto, actions, comentarios);
        feed.appendChild(card);
    });
}

// Criar publicação
function criarPost() {
    const campo = document.getElementById("postText");
    const texto = campo.value.trim();

    if (!texto) {
        alert("Digite algo para publicar!");
        return;
    }

    const novoPost = {
        nome: "Meu perfil",
        texto: texto,
        data: new Date().toLocaleString("pt-BR"),
        curtidas: 0,
        curtido: false,
        comentarios: []
    };

    posts.unshift(novoPost);

    salvarPosts();
    renderizarFeed();

    campo.value = "";
}

// Curtir publicação
function curtirPost(index) {
    const post = posts[index];

    if (post.curtido) {
        post.curtidas--;
        post.curtido = false;
    } else {
        post.curtidas++;
        post.curtido = true;
    }

    salvarPosts();
    renderizarFeed();
}

// Comentar publicação
function comentarPost(index) {
    const comentario = prompt("Escreva seu comentário:");

    if (!comentario || !comentario.trim()) return;

    posts[index].comentarios.push(
        "Você: " + comentario.trim()
    );

    salvarPosts();
    renderizarFeed();
}

// Excluir publicação
function excluirPost(index) {
    const confirmar = confirm(
        "Deseja realmente excluir esta publicação?"
    );

    if (confirmar) {
        posts.splice(index, 1);
        salvarPosts();
        renderizarFeed();
    }
}

// Inicializar feed
renderizarFeed();
