
// =====================================
// 1. SELECIONAR ELEMENTOS
// =====================================

const publishButton = document.querySelector(".publish-button");
const feed = document.querySelector(".container");


// =====================================
// 2. CRIAR ÁREA DE TEXTO
// =====================================

const newPost = document.querySelector(".new-post");

const textArea = document.createElement("textarea");

textArea.className = "post-input";
textArea.placeholder = "O que você está pensando?";
textArea.rows = 3;

textArea.style.width = "100%";
textArea.style.padding = "12px";
textArea.style.marginTop = "15px";
textArea.style.borderRadius = "8px";
textArea.style.border = "1px solid #ddd";
textArea.style.fontFamily = "Arial";

newPost.appendChild(textArea);


// =====================================
// 3. PUBLICAR POSTAGEM
// =====================================

publishButton.addEventListener("click", function () {

    const message = textArea.value.trim();

    if (message === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="post-header">

            <div class="avatar">M</div>

            <div class="post-user">
                <strong>Maria</strong>
                <span>Agora mesmo</span>
            </div>

        </div>

        <div class="post-text">
            <p></p>
        </div>

        <div class="post-actions">

            <button class="like-button">
                ♡ Curtir
            </button>

            <button class="comment-button">
                💬 Comentar
            </button>

            <button class="share-button">
                ↗ Compartilhar
            </button>

        </div>
    `;

    post.querySelector(".post-text p").textContent = message;

    feed.insertBefore(post, newPost.nextSibling);

    textArea.value = "";

    alert("Publicação realizada com sucesso!");

});


// =====================================
// 4. CURTIR PUBLICAÇÃO
// =====================================

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("like-button")) {

        const button = event.target;

        if (button.classList.contains("liked")) {

            button.classList.remove("liked");
            button.textContent = "♡ Curtir";

        } else {

            button.classList.add("liked");
            button.textContent = "♥ Curtido";

        }

    }

});


// =====================================
// 5. COMENTAR PUBLICAÇÃO
// =====================================

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("comment-button")) {

        const comment = prompt("Escreva seu comentário:");

        if (comment && comment.trim() !== "") {

            const post = event.target.closest(".post");

            const commentText = document.createElement("p");

            commentText.className = "comment-note";

            commentText.textContent = "Maria: " + comment.trim();

            post.appendChild(commentText);

        }

    }

});


// =====================================
// 6. COMPARTILHAR PUBLICAÇÃO
// =====================================

document.addEventListener("click", async function (event) {

    if (event.target.classList.contains("share-button")) {

        const post = event.target.closest(".post");

        const text = post.querySelector(".post-text").innerText;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "Mini Feed",
                    text: text
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(text);

                alert("Texto copiado para compartilhar!");

            } else {

                alert("Compartilhamento não disponível neste navegador.");

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Não foi possível compartilhar.");
            }

        }

    }

});
