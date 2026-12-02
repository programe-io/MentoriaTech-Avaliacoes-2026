// Seleciona elementos principais da página
const newPostSection = document.querySelector(".new-post");
const publishButton = document.querySelector(".new-post button");
const mainContainer = document.querySelector("main");

// Cria um campo de texto dentro da área de nova publicação para digitar postagens de MPB
const postInput = document.createElement("input");
postInput.type = "text";
postInput.placeholder = "Compartilhe uma música ou artista da MPB...";
postInput.classList.add("post-input");

const userInfo = document.querySelector(".new-post .user-info");
userInfo.appendChild(postInput);

// Função para ativar os botões "Curtir" e "Comentar" em qualquer postagem
function configurarAcoesPost(postElement) {
    const buttons = postElement.querySelectorAll(".post-actions button");
    const likeButton = buttons[0];
    const commentButton = buttons[1];

    let likes = 0;
    let liked = false;

    if (likeButton) {
        likeButton.addEventListener("click", () => {
            liked = !liked;
            likes = liked ? likes + 1 : Math.max(0, likes - 1);
            likeButton.textContent = liked ? `Curtido (${likes})` : "Curtir";
        });
    }

    if (commentButton) {
        commentButton.addEventListener("click", () => {
            let commentsList = postElement.querySelector(".comments-list");

            if (!commentsList) {
                commentsList = document.createElement("div");
                commentsList.classList.add("comments-list");
                commentsList.style.marginTop = "12px";
                postElement.appendChild(commentsList);
            }

            const textoComentario = prompt("Escreva um comentário sobre essa música/postagem:");
            if (textoComentario && textoComentario.trim() !== "") {
                const comentarioItem = document.createElement("p");
                comentarioItem.textContent = `💬 ${textoComentario.trim()}`;
                comentarioItem.style.fontSize = "14px";
                comentarioItem.style.marginTop = "6px";
                comentarioItem.style.color = "#444444";
                commentsList.appendChild(comentarioItem);
            }
        });
    }
}

// Aplica as interações às postagens já existentes no HTML
document.querySelectorAll("article.post").forEach((post) => {
    configurarAcoesPost(post);
});

// Cria uma nova postagem no feed ao clicar em "Publicar"
publishButton.addEventListener("click", () => {
    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite algo sobre MPB antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");
    novaPostagem.classList.add("post");

    novaPostagem.innerHTML = `
        <div class="post-header">
            <div class="avatar">C</div>
            <div class="user-info">
                <strong>Caetano Veloso</strong>
                <span>agora mesmo</span>
            </div>
        </div>
        <div class="post-text">
            <p>${texto}</p>
        </div>
        <div class="post-actions">
            <button type="button">Curtir</button>
            <button type="button">Comentar</button>
        </div>
    `;

    // Insere logo após a seção ".new-post"
    newPostSection.insertAdjacentElement("afterend", novaPostagem);

    // Ativa "Curtir" e "Comentar" na nova postagem
    configurarAcoesPost(novaPostagem);

    // Limpa o campo após publicar
    postInput.value = "";
});