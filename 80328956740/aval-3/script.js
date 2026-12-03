
const postForm = document.getElementById("postForm");
const postText = document.getElementById("postText");
const imageUrl = document.getElementById("imageUrl");
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const totalPosts = document.getElementById("totalPosts");
const themeButton = document.getElementById("themeButton");

let posts = [];

try {
    posts = JSON.parse(localStorage.getItem("miniFeedPosts")) || [];
    if (!Array.isArray(posts)) posts = [];
} catch {
    posts = [];
}

// Salvar publicações
function salvarPosts() {
    localStorage.setItem("miniFeedPosts", JSON.stringify(posts));
}

// Atualizar contador
function atualizarContador() {
    totalPosts.textContent = posts.length;
}

// Criar uma publicação
function criarPost(texto, imagem = "", curtidas = 0, comentarios = []) {
    const post = {
        id: Date.now() + Math.random(),
        texto,
        imagem,
        curtidas,
        comentarios,
        curtido: false,
        data: new Date().toISOString()
    };

    posts.unshift(post);

    salvarPosts();
    renderizarPosts();
}

// Formulário de publicação
postForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = postText.value.trim();
    const imagem = imageUrl.value.trim();

    if (!texto) {
        alert("Digite algo antes de publicar!");
        return;
    }

    if (imagem) {
        try {
            const url = new URL(imagem);

            if (!["http:", "https:"].includes(url.protocol)) {
                alert("Insira um endereço de imagem válido.");
                return;
            }
        } catch {
            alert("O endereço da imagem é inválido.");
            return;
        }
    }

    criarPost(texto, imagem);

    postText.value = "";
    imageUrl.value = "";

    alert("Publicação criada com sucesso!");
});

// Formatar data
function formatarData(data) {
    const minutos = Math.floor(
        (Date.now() - new Date(data).getTime()) / 60000
    );

    if (!Number.isFinite(minutos) || minutos < 0) return "Agora";

    if (minutos < 1) return "Agora";
    if (minutos < 60) return `Há ${minutos} minutos`;

    const horas = Math.floor(minutos / 60);

    if (horas < 24) return `Há ${horas} horas`;

    const dias = Math.floor(horas / 24);

    if (dias === 1) return "Ontem";

    return `Há ${dias} dias`;
}

// Renderizar publicações
function renderizarPosts() {
    postsContainer.innerHTML = "";

    const pesquisa = searchInput.value.toLowerCase().trim();

    const postsFiltrados = posts.filter(post =>
        post.texto.toLowerCase().includes(pesquisa)
    );

    emptyMessage.hidden = postsFiltrados.length > 0;

    postsFiltrados.forEach(post => {
        const article = document.createElement("article");
        article.className = "post card";

        const header = document.createElement("div");
        header.className = "post-header";

        const user = document.createElement("div");
        user.className = "user-info";

        const avatar = document.createElement("div");
        avatar.className = "avatar main-avatar";
        avatar.textContent = "U";

        const userText = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = "Usuário";

        const date = document.createElement("span");
        date.textContent = formatarData(post.data);

        userText.append(name, date);
        user.append(avatar, userText);

        const deleteButton = document.createElement("button");
        deleteButton.className = "post-menu";
        deleteButton.textContent = "Excluir";
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", "Excluir publicação");

        deleteButton.addEventListener("click", () => {
            if (!confirm("Deseja excluir esta publicação?")) return;

            posts = posts.filter(item => item.id !== post.id);
            salvarPosts();
            renderizarPosts();
        });

        header.append(user, deleteButton);

        const content = document.createElement("div");
        content.className = "post-content";

        const paragraph = document.createElement("p");
        paragraph.textContent = post.texto;

        content.append(paragraph);

        article.append(header, content);

        if (post.imagem) {
            const imageBox = document.createElement("div");
            imageBox.className = "post-image";

            const image = document.createElement("img");
            image.src = post.imagem;
            image.alt = "Imagem da publicação";
            image.loading = "lazy";

            image.addEventListener("error", () => {
                imageBox.textContent = "Não foi possível carregar a imagem.";
            });

            imageBox.append(image);
            article.append(imageBox);
        }

        const stats = document.createElement("div");
        stats.className = "post-stats";

        const likeCount = document.createElement("span");
        likeCount.className = "like-count";
        likeCount.textContent = `❤️ ${post.curtidas} curtidas`;

        const commentCount = document.createElement("span");
        commentCount.className = "comment-count";
        commentCount.textContent =
            `${post.comentarios.length} comentários`;

        stats.append(likeCount, commentCount);

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        likeButton.className = "like-button";
        likeButton.textContent = "♡ Curtir";
        likeButton.type = "button";

        likeButton.addEventListener("click", () => {
            post.curtido = !post.curtido;

            post.curtidas += post.curtido ? 1 : -1;

            salvarPosts();
            renderizarPosts();
        });

        if (post.curtido) {
            likeButton.classList.add("liked");
            likeButton.textContent = "♥ Curtido";
        }

        const commentButton = document.createElement("button");
        commentButton.className = "comment-toggle";
        commentButton.textContent = "▢ Comentar";
        commentButton.type = "button";

        actions.append(likeButton, commentButton);

        const commentsArea = document.createElement("div");
        commentsArea.className = "comments-area";

        const commentsList = document.createElement("div");
        commentsList.className = "comments-list";

        post.comentarios.forEach(comentario => {
            const comment = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = "Você: ";

            comment.append(strong, document.createTextNode(comentario));
            commentsList.append(comment);
        });

        const commentForm = document.createElement("form");
        commentForm.className = "comment-form";

        const commentInput = document.createElement("input");
        commentInput.type = "text";
        commentInput.placeholder = "Escreva um comentário...";
        commentInput.required = true;

        const sendButton = document.createElement("button");
        sendButton.type = "submit";
        sendButton.textContent = "Enviar";

        commentForm.append(commentInput, sendButton);
        commentsArea.append(commentsList, commentForm);

        commentButton.addEventListener("click", () => {
            commentsArea.classList.toggle("open");

            if (commentsArea.classList.contains("open")) {
                commentInput.focus();
            }
        });

        commentForm.addEventListener("submit", event => {
            event.preventDefault();

            const comentario = commentInput.value.trim();

            if (!comentario) return;

            post.comentarios.push(comentario);

            salvarPosts();
            renderizarPosts();
        });

        article.append(stats, actions, commentsArea);
        postsContainer.append(article);
    });

    atualizarContador();
}

// Pesquisa
searchInput.addEventListener("input", renderizarPosts);

// Modo escuro
function atualizarTema() {
    const escuro = document.body.classList.contains("dark");

    themeButton.textContent = escuro ? "☀️" : "🌙";

    localStorage.setItem("miniFeedTema", escuro ? "dark" : "light");
}

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    atualizarTema();
});

if (localStorage.getItem("miniFeedTema") === "dark") {
    document.body.classList.add("dark");
}

atualizarTema();

// Navegação ativa
document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".navigation a").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// Carregar publicações salvas
renderizarPosts();
