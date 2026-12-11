
// ELEMENTOS

const feed = document.getElementById("feed");

const postText = document.getElementById("postText");

const publishButton = document.getElementById("publishButton");

const addStory = document.getElementById("addStory");


// CURTIR PUBLICAÇÕES

feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".like-button");

    if (!botao) return;

    const postagem = botao.closest(".post");

    const contador = postagem.querySelector(".like-count");

    const icone = botao.querySelector("i");

    let quantidade = Number(
        contador.textContent.match(/\d+/)?.[0] || 0
    );

    const curtiu = botao.classList.toggle("liked");

    if (curtiu) {

        quantidade++;

        icone.classList.remove("far");
        icone.classList.add("fas");

    } else {

        quantidade--;

        icone.classList.remove("fas");
        icone.classList.add("far");

    }

    contador.textContent = quantidade + " curtidas";

});


// CRIAR PUBLICAÇÃO

publishButton.addEventListener("click", function() {

    const texto = postText.value.trim();

    if (texto === "") {
        alert("Digite uma publicação!");
        return;
    }

    const postagem = document.createElement("article");

    postagem.className = "post";

    postagem.innerHTML = `

        <div class="post-header">

            <div class="profile">

                <img src="https://i.pravatar.cc/150?img=11" alt="Meu perfil">

                <div>
                    <strong>meu_perfil</strong>
                    <span>Agora mesmo</span>
                </div>

            </div>

            <i class="fas fa-ellipsis"></i>

        </div>

        <div class="post-content">
            <p class="post-description"></p>
        </div>

        <div class="post-actions">

            <button class="like-button" aria-label="Curtir">
                <i class="far fa-heart"></i>
            </button>

            <button aria-label="Comentar">
                <i class="far fa-comment"></i>
            </button>

            <button aria-label="Compartilhar">
                <i class="far fa-paper-plane"></i>
            </button>

        </div>

        <div class="post-content">

            <strong class="like-count">0 curtidas</strong>

            <div class="comment-list"></div>

            <div class="comment-area">

                <input type="text" placeholder="Adicione um comentário...">

                <button class="send-comment">Enviar</button>

            </div>

        </div>

    `;

    postagem.querySelector(".post-description").textContent = texto;

    feed.prepend(postagem);

    postText.value = "";

});


// ADICIONAR COMENTÁRIOS

feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".send-comment");

    if (!botao) return;

    const postagem = botao.closest(".post");

    const campo = postagem.querySelector(".comment-area input");

    const lista = postagem.querySelector(".comment-list");

    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");

    comentario.className = "comment";

    comentario.textContent = "Você: " + texto;

    lista.appendChild(comentario);

    campo.value = "";

});


// ADICIONAR STORY

addStory.addEventListener("click", function() {

    const stories = document.getElementById("stories");

    const novoStory = document.createElement("div");

    novoStory.className = "story";

    novoStory.innerHTML = `

        <div class="story-border">

            <img
                src="https://i.pravatar.cc/150?img=11"
                alt="Meu novo story"
            >

        </div>

        <p>Meu story</p>

    `;

    stories.appendChild(novoStory);

    alert("Story adicionado!");

});
