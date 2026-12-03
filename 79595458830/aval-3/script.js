
// CURTIR PUBLICAÇÕES

document.querySelectorAll(".like").forEach(botao => {

    botao.addEventListener("click", function() {

        this.classList.toggle("liked");

        if (this.classList.contains("liked")) {
            this.textContent = "♥";
        } else {
            this.textContent = "♡";
        }

    });

});


// SALVAR PUBLICAÇÕES

document.querySelectorAll(".save").forEach(botao => {

    botao.addEventListener("click", function() {

        if (this.textContent === "♧") {
            this.textContent = "🔖";
        } else {
            this.textContent = "♧";
        }

    });

});


// COMENTÁRIOS

document.querySelectorAll(".comment-form").forEach(form => {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const input = this.querySelector("input");
        const comentario = input.value.trim();

        if (comentario === "") return;

        const novoComentario = document.createElement("p");

        novoComentario.textContent = "Você: " + comentario;

        const areaComentarios =
            this.previousElementSibling;

        areaComentarios.appendChild(novoComentario);

        input.value = "";

    });

});


// CRIAR PUBLICAÇÃO

document.getElementById("criar").addEventListener("click", function(event) {

    event.preventDefault();

    const legenda = prompt("Digite a legenda da publicação:");

    if (!legenda || !legenda.trim()) return;

    const imagem = prompt("Cole o endereço de uma imagem:");

    if (!imagem || !imagem.trim()) return;

    const feed = document.getElementById("feed");

    const post = document.createElement("article");

    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const foto = document.createElement("img");
    foto.src = "https://i.pravatar.cc/100?img=1";

    const nome = document.createElement("strong");
    nome.textContent = "sarah.cm";

    cabecalho.append(foto, nome);

    const imagemPost = document.createElement("img");
    imagemPost.className = "post-image";
    imagemPost.src = imagem;
    imagemPost.alt = "Publicação de Sarah";

    const acoes = document.createElement("div");
    acoes.className = "actions";

    acoes.innerHTML = `
        <button class="like">♡</button>
        <button>💬</button>
        <button>➤</button>
        <button class="save">♧</button>
    `;

    const curtidas = document.createElement("p");
    curtidas.className = "likes";
    curtidas.textContent = "0 curtidas";

    const texto = document.createElement("p");

    const usuario = document.createElement("strong");
    usuario.textContent = "sarah.cm ";

    texto.append(usuario, document.createTextNode(legenda));

    const comentarios = document.createElement("div");
    comentarios.className = "comments";

    const formulario = document.createElement("form");
    formulario.className = "comment-form";

    formulario.innerHTML = `
        <input type="text" placeholder="Adicione um comentário...">
        <button>Publicar</button>
    `;

    post.append(
        cabecalho,
        imagemPost,
        acoes,
        curtidas,
        texto,
        comentarios,
        formulario
    );

    feed.prepend(post);

    // Ativa as funções do novo post
    ativarFuncoes(post);

});


// FUNÇÕES DOS NOVOS POSTS

function ativarFuncoes(post) {

    post.querySelector(".like").addEventListener("click", function() {

        this.classList.toggle("liked");

        this.textContent =
            this.classList.contains("liked") ? "♥" : "♡";

    });

    post.querySelector(".save").addEventListener("click", function() {

        this.textContent =
            this.textContent === "♧" ? "🔖" : "♧";

    });

    post.querySelector(".comment-form").addEventListener("submit", function(event) {

        event.preventDefault();

        const input = this.querySelector("input");
        const comentario = input.value.trim();

        if (!comentario) return;

        const novoComentario = document.createElement("p");

        novoComentario.textContent = "Você: " + comentario;

        post.querySelector(".comments").appendChild(novoComentario);

        input.value = "";

    });

}
