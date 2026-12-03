
const formulario = document.getElementById("postForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = document.getElementById("postText").value.trim();
    const imagem = document.getElementById("postImage").value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // CRIAR POSTAGEM
    const post = document.createElement("article");
    post.className = "post";

    // CABEÇALHO
    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    cabecalho.innerHTML = `
        <div class="user">
            <div class="avatar">L</div>
            <div class="user-info">
                <strong>Lucas Oliveira</strong>
                <span>Agora mesmo</span>
            </div>
        </div>
    `;

    // TEXTO
    const paragrafo = document.createElement("p");
    paragrafo.className = "post-text";
    paragrafo.textContent = texto;

    post.appendChild(cabecalho);
    post.appendChild(paragrafo);

    // IMAGEM OPCIONAL
    if (imagem !== "") {

        try {
            const endereco = new URL(imagem);

            if (!["http:", "https:"].includes(endereco.protocol)) {
                alert("Informe um endereço de imagem válido.");
                return;
            }

            const foto = document.createElement("img");
            foto.className = "post-image";
            foto.src = endereco.href;
            foto.alt = "Imagem da publicação";
            post.appendChild(foto);

        } catch {
            alert("O endereço da imagem é inválido.");
            return;
        }
    }

    // BOTÕES
    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    acoes.innerHTML = `
        <button class="like-button" onclick="curtir(this)">
            ❤️ Curtir <span>0</span>
        </button>

        <button onclick="comentar(this)">
            💬 Comentar
        </button>
    `;

    post.appendChild(acoes);

    // ÁREA DE COMENTÁRIOS
    const comentarios = document.createElement("div");
    comentarios.className = "comments";

    post.appendChild(comentarios);

    // ADICIONAR NO INÍCIO DO FEED
    document.getElementById("posts").prepend(post);

    // LIMPAR CAMPOS
    formulario.reset();

    alert("Publicação realizada com sucesso!");

});


// FUNÇÃO CURTIR
function curtir(botao) {

    const contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    quantidade++;

    contador.textContent = quantidade;

}


// FUNÇÃO COMENTAR
function comentar(botao) {

    const post = botao.closest(".post");

    const areaComentarios = post.querySelector(".comments");

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    const novoComentario = document.createElement("div");

    novoComentario.className = "comment";

    novoComentario.textContent = "Você: " + comentario;

    areaComentarios.appendChild(novoComentario);

}
