
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.dataset.total || 120
    );

    const curtido = botao.classList.toggle("curtido");

    if (curtido) {
        quantidade++;
        botao.innerHTML = "❤️";
    } else {
        quantidade--;
        botao.innerHTML = "♡";
    }

    likes.dataset.total = quantidade;
    likes.innerText = quantidade + " curtidas";
}

function comentar() {
    document.querySelector(".post input").focus();
}

function enviarComentario(event, input) {
    if (event.key === "Enter") {
        const texto = input.value.trim();

        if (texto === "") return;

        const lista = input.nextElementSibling;

        const comentario = document.createElement("p");
        comentario.className = "comment-item";

        const nome = document.createElement("strong");
        nome.textContent = "raylson ";

        comentario.appendChild(nome);
        comentario.appendChild(
            document.createTextNode(texto)
        );

        lista.appendChild(comentario);

        input.value = "";
    }
}

function publicar() {
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!imagem) {
        alert("Coloque o link de uma imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";
    cabecalho.innerHTML = '<div class="avatar">😎</div><strong>raylson</strong><span>•••</span>';

    const foto = document.createElement("img");
    foto.src = imagem;
    foto.alt = "Publicação de Raylson";
    foto.className = "post-image";

    foto.onerror = function() {
        alert("Não foi possível carregar essa imagem.");
        post.remove();
    };

    const acoes = document.createElement("div");
    acoes.className = "actions";
    acoes.innerHTML = `
        <button onclick="curtir(this)">♡</button>
        <button onclick="comentar()">💬</button>
        <button>➤</button>
        <button class="save">♧</button>
    `;

    const curtidas = document.createElement("p");
    curtidas.className = "likes";
    curtidas.dataset.total = "0";
    curtidas.innerText = "0 curtidas";

    const legendaPost = document.createElement("p");
    legendaPost.className = "caption";

    const nome = document.createElement("strong");
    nome.textContent = "raylson ";

    legendaPost.appendChild(nome);
    legendaPost.appendChild(
        document.createTextNode(legenda)
    );

    const comentarios = document.createElement("p");
    comentarios.className = "comments";
    comentarios.textContent = "Ver todos os comentários";

    const input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";
    input.onkeydown = function(event) {
        enviarComentario(event, input);
    };

    const lista = document.createElement("div");
    lista.className = "comment-list";

    post.append(
        cabecalho,
        foto,
        acoes,
        curtidas,
        legendaPost,
        comentarios,
        input,
        lista
    );

    document.getElementById("feed").prepend(post);

    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso! 📸");
}
