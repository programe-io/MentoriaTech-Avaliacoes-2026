
let curtidas = new Set();

// Curtir e descurtir publicações
function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    if (curtidas.has(post)) {
        curtidas.delete(post);
        botao.textContent = "♡";
        botao.classList.remove("liked");
    } else {
        curtidas.add(post);
        botao.textContent = "♥";
        botao.classList.add("liked");
    }

    contador.textContent = curtidas.has(post)
        ? "1 curtida"
        : "0 curtidas";
}

// Criar comentários
function comentar(botao) {
    const post = botao.closest(".post");
    post.querySelector(".comment-input").focus();
}

// Enviar comentário apertando Enter
function enviarEnter(event, input) {
    if (event.key === "Enter") {
        const texto = input.value.trim();

        if (texto === "") return;

        const comentarios = input.previousElementSibling;
        const comentario = document.createElement("p");

        comentario.textContent = "Você: " + texto;

        comentarios.appendChild(comentario);
        input.value = "";
    }
}

// Criar nova publicação
function criarPost() {
    const nome = document.getElementById("nome").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !legenda || !imagem) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }

        const post = document.createElement("article");
        post.className = "post";

        const cabecalho = document.createElement("div");
        cabecalho.className = "post-header";

        const titulo = document.createElement("strong");
        titulo.textContent = nome;

        cabecalho.appendChild(titulo);

        const foto = document.createElement("img");
        foto.className = "post-image";
        foto.src = url.href;
        foto.alt = "Imagem da publicação";

        foto.onerror = () => {
            foto.alt = "Não foi possível carregar a imagem";
        };

        const acoes = document.createElement("div");
        acoes.className = "post-actions";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "♡";
        botaoCurtir.onclick = () => curtir(botaoCurtir);

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "💬";
        botaoComentar.onclick = () => comentar(botaoComentar);

        acoes.append(botaoCurtir, botaoComentar);

        const contador = document.createElement("p");
        contador.className = "likes";
        contador.textContent = "0 curtidas";

        const descricao = document.createElement("p");
        const nomeAutor = document.createElement("strong");
        nomeAutor.textContent = nome + " ";
        descricao.append(nomeAutor, document.createTextNode(legenda));

        const comentarios = document.createElement("div");
        comentarios.className = "comments";

        const campo = document.createElement("input");
        campo.className = "comment-input";
        campo.placeholder = "Adicione um comentário...";
        campo.onkeydown = (event) => enviarEnter(event, campo);

        post.append(
            cabecalho,
            foto,
            acoes,
            contador,
            descricao,
            comentarios,
            campo
        );

        document.getElementById("feed").prepend(post);

        document.getElementById("nome").value = "";
        document.getElementById("legenda").value = "";
        document.getElementById("imagem").value = "";

    } catch (erro) {
        alert("Digite um endereço de imagem válido!");
    }
}
