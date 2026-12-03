
// Selecionando elementos
const publishButton = document.getElementById("publish-btn");
const postInput = document.getElementById("post-input");
const feed = document.getElementById("feed");

// Função para publicar uma nova postagem
publishButton.addEventListener("click", function () {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // Criando o artigo
    const post = document.createElement("article");
    post.classList.add("post");

    // Criando cabeçalho
    const header = document.createElement("div");
    header.classList.add("post-header");

    header.innerHTML = `
        <div class="avatar">A</div>
        <div>
            <strong>Aluno</strong>
            <span>Agora mesmo</span>
        </div>
    `;

    // Criando texto
    const paragrafo = document.createElement("p");
    paragrafo.classList.add("post-text");
    paragrafo.textContent = texto;

    // Criando ações
    const actions = document.createElement("div");
    actions.classList.add("post-actions");

    actions.innerHTML = `
        <button class="like-btn">
            Curtir <span>0</span>
        </button>
        <button class="comment-btn">Comentar</button>
    `;

    // Área de comentários
    const comments = document.createElement("div");
    comments.classList.add("comments");

    // Adicionando elementos à postagem
    post.appendChild(header);
    post.appendChild(paragrafo);
    post.appendChild(actions);
    post.appendChild(comments);

    // Adicionando ao início do feed
    feed.prepend(post);

    // Limpando campo
    postInput.value = "";

});

// Curtidas e comentários
feed.addEventListener("click", function (event) {

    // Curtir publicação
    if (event.target.closest(".like-btn")) {

        const button = event.target.closest(".like-btn");
        const contador = button.querySelector("span");

        let curtidas = Number(contador.textContent);

        curtidas++;

        contador.textContent = curtidas;
        button.style.backgroundColor = "#0b5ed7";
    }

    // Comentar publicação
    if (event.target.closest(".comment-btn")) {

        const button = event.target.closest(".comment-btn");
        const post = button.closest(".post");
        const comments = post.querySelector(".comments");

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("div");

            novoComentario.classList.add("comment");
            novoComentario.textContent = "Você: " + comentario.trim();

            comments.appendChild(novoComentario);
        }
    }

});
