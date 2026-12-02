
// CURTIR PUBLICAÇÕES
document.addEventListener("click", function(event) {

    const botao = event.target.closest(".like-btn");

    if (botao) {

        const contador = botao.querySelector("span");

        let curtidas = Number(contador.textContent);

        const curtiu = botao.classList.toggle("liked");

        if (curtiu) {
            curtidas++;
        } else {
            curtidas--;
        }

        contador.textContent = curtidas;

        const icone = botao.querySelector("i");

        icone.className = curtiu
            ? "bx bxs-heart"
            : "bx bx-heart";
    }

});

// COMENTAR PUBLICAÇÕES
document.addEventListener("click", function(event) {

    if (event.target.closest(".comment-btn")) {

        const postagem = event.target.closest(".post");

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const area = postagem.querySelector(".comments");

            const novoComentario = document.createElement("div");

            novoComentario.classList.add("comment");

            novoComentario.textContent = comentario.trim();

            area.appendChild(novoComentario);
        }

    }

});

// CRIAR NOVA PUBLICAÇÃO
const formulario = document.getElementById("post-form");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const campo = document.getElementById("post-text");

    const texto = campo.value.trim();

    if (texto === "") {
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.classList.add("post");

    novaPostagem.innerHTML = `
        <header class="post-header">

            <div class="profile">

                <img
                    src="https://i.pravatar.cc/150?img=5"
                    alt="Perfil do usuário">

                <div>
                    <strong>Você</strong>
                    <span>Agora mesmo</span>
                </div>

            </div>

            <i class="bx bx-dots-horizontal-rounded"></i>

        </header>

        <p style="padding: 15px;"></p>

        <div class="post-actions">

            <button class="like-btn">
                <i class="bx bx-heart"></i>
                <span>0</span>
            </button>

            <button class="comment-btn">
                <i class="bx bx-comment"></i>
            </button>

            <button class="share-btn">
                <i class="bx bx-send"></i>
            </button>

        </div>

        <div class="comments"></div>
    `;

    novaPostagem.querySelector("p").textContent = texto;

    const posts = document.getElementById("posts");

    posts.prepend(novaPostagem);

    campo.value = "";

    alert("Publicação criada com sucesso!");

});

// BOTÃO DE MENU
const menu = document.getElementById("menu-btn");

menu.addEventListener("click", function() {

    alert("Menu do Instagram aberto!");

});
