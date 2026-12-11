function publicar() {

    let usuario = document.getElementById("usuario").value;
    let imagem = document.getElementById("imagem").value;
    let legenda = document.getElementById("legenda").value;

    if (usuario.trim() === "" || imagem.trim() === "" || legenda.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let feed = document.getElementById("publicacoes");

    let post = document.createElement("article");
    post.className = "post";

    let topo = document.createElement("div");
    topo.className = "usuario";

    let nome = document.createElement("strong");
    nome.textContent = usuario;

    let fotoPerfil = document.createElement("img");
    fotoPerfil.src = "https://i.pravatar.cc/100?u=" + encodeURIComponent(usuario);
    fotoPerfil.alt = "Foto de perfil";

    topo.appendChild(fotoPerfil);
    topo.appendChild(nome);

    let foto = document.createElement("img");
    foto.className = "foto";
    foto.src = imagem;
    foto.alt = "Imagem da publicação";

    foto.onerror = function() {
        alert("Não foi possível carregar a imagem!");
        post.remove();
    };

    let acoes = document.createElement("div");
    acoes.className = "acoes";

    let botaoCurtir = document.createElement("button");
    botaoCurtir.innerHTML = '❤️ <span>0</span>';
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    let botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";
    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);

    let texto = document.createElement("p");

    let nomeLegenda = document.createElement("strong");
    nomeLegenda.textContent = usuario + " ";

    texto.appendChild(nomeLegenda);
    texto.appendChild(document.createTextNode(legenda));

    let comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.appendChild(topo);
    post.appendChild(foto);
    post.appendChild(acoes);
    post.appendChild(texto);
    post.appendChild(comentarios);

    feed.prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";
}

function curtir(botao) {

    let contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    contador.textContent = curtidas + 1;
}

function comentar(botao) {

    let post = botao.closest(".post");

    let comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    let area = post.querySelector(".comentarios");

    let novoComentario = document.createElement("p");

    novoComentario.textContent = "💬 " + comentario;

    area.appendChild(novoComentario);
}