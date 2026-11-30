
function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".curtidas");

    let quantidade = Number(
        contador.dataset.total || 0
    );

    const curtido = botao.dataset.curtido === "true";

    if (curtido) {
        quantidade--;
        botao.dataset.curtido = "false";
        botao.textContent = "❤️";
    } else {
        quantidade++;
        botao.dataset.curtido = "true";
        botao.textContent = "❤️";
    }

    contador.dataset.total = quantidade;
    contador.textContent = quantidade + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");

    const campo = post.querySelector(
        ".campo-comentario"
    );

    const lista = post.querySelector(
        ".comentarios"
    );

    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");
    comentario.textContent = "Você: " + texto;

    lista.appendChild(comentario);

    campo.value = "";
}

function focarComentario(botao) {
    const post = botao.closest(".post");

    post.querySelector(
        ".campo-comentario"
    ).focus();
}

function publicar() {
    const usuario = document.getElementById("usuario")
        .value.trim();

    const legenda = document.getElementById("legenda")
        .value.trim();

    const imagem = document.getElementById("imagem")
        .value.trim();

    if (!usuario || !legenda || !imagem) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }

        const feed = document.getElementById("feed");

        const post = document.createElement("article");
        post.className = "post";

        const perfil = document.createElement("div");
        perfil.className = "perfil";

        const nome = document.createElement("strong");
        nome.textContent = usuario;

        const foto = document.createElement("img");
        foto.className = "foto-post";
        foto.src = url.href;
        foto.alt = "Imagem da publicação";
        foto.onerror = () => {
            foto.alt = "Não foi possível carregar a imagem";
        };

        const topo = document.createElement("div");
        topo.className = "perfil";
        topo.appendChild(nome);

        const legendaPost = document.createElement("p");
        legendaPost.textContent = legenda;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️";
        botaoCurtir.dataset.curtido = "false";
        botaoCurtir.onclick = function() {
            curtir(this);
        };

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "💬";
        botaoComentar.onclick = function() {
            focarComentario(this);
        };

        acoes.append(botaoCurtir, botaoComentar);

        const curtidas = document.createElement("p");
        curtidas.className = "curtidas";
        curtidas.textContent = "0 curtidas";
        curtidas.dataset.total = 0;

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const campo = document.createElement("input");
        campo.className = "campo-comentario";
        campo.placeholder = "Adicione um comentário...";

        const enviar = document.createElement("button");
        enviar.textContent = "Comentar";
        enviar.onclick = function() {
            comentar(this);
        };

        post.append(
            topo,
            foto,
            acoes,
            curtidas,
            legendaPost,
            comentarios,
            campo,
            enviar
        );

        feed.prepend(post);

        document.getElementById("usuario").value = "";
        document.getElementById("legenda").value = "";
        document.getElementById("imagem").value = "";

    } catch (erro) {
        alert("Informe uma URL válida para a imagem!");
    }
}
