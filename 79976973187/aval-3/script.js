
function curtir(botao) {
    const contador = botao.querySelector("span");

    let total = Number(contador.textContent);

    total++;

    contador.textContent = total;
}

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
    } catch {
        alert("Digite uma URL de imagem válida!");
        return;
    }

    const feed = document.getElementById("feed");

    const post = document.createElement("article");
    post.className = "post";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";
    avatar.alt = "Foto de perfil";

    const nomeUsuario = document.createElement("strong");
    nomeUsuario.textContent = nome;

    usuario.append(avatar, nomeUsuario);

    const foto = document.createElement("img");
    foto.className = "foto";
    foto.src = imagem;
    foto.alt = "Publicação de " + nome;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ ";

    const contador = document.createElement("span");
    contador.textContent = "0";

    botaoCurtir.append(contador);

    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";

    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    const compartilhar = document.createElement("button");
    compartilhar.textContent = "📤";

    acoes.append(
        botaoCurtir,
        botaoComentar,
        compartilhar
    );

    const texto = document.createElement("p");
    texto.className = "legenda";

    const nomeLegenda = document.createElement("strong");
    nomeLegenda.textContent = nome + " ";

    texto.append(nomeLegenda, document.createTextNode(legenda));

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(usuario, foto, acoes, texto, comentarios);

    feed.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("imagem").value = "";
}

function comentar(botao) {

    const area = botao.closest(".post")
        .querySelector(".comentarios");

    if (area.querySelector("input")) return;

    const campo = document.createElement("input");
    campo.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.onclick = function() {

        const texto = campo.value.trim();

        if (!texto) return;

        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.textContent = texto;

        area.append(comentario);

        campo.remove();
        enviar.remove();
    };

    area.append(campo, enviar);
}
