
// FUNÇÃO PARA CURTIR PUBLICAÇÕES
function curtir(botao) {
    let curtidas = Number(botao.dataset.curtidas || 0);

    let curtiu = botao.dataset.curtiu === "true";

    if (curtiu) {
        curtidas--;
        botao.dataset.curtiu = "false";
        botao.textContent = "🤍 Curtir";
    } else {
        curtidas++;
        botao.dataset.curtiu = "true";
        botao.textContent = "❤️ Curtido";
    }

    botao.dataset.curtidas = curtidas;

    let artigo = botao.closest("article");
    let contador = artigo.querySelector(".contador");

    if (contador) {
        contador.textContent = curtidas + " curtidas";
    }
}

// FUNÇÃO PARA COMENTAR
function comentar(botao) {
    let comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        let artigo = botao.closest("article");

        let novoComentario = document.createElement("p");

        novoComentario.textContent = "💬 Você: " + comentario;

        artigo.appendChild(novoComentario);
    }
}

// FUNÇÃO PARA CRIAR PUBLICAÇÃO
function publicar() {
    let legenda = prompt("Digite a legenda da publicação:");

    if (!legenda || legenda.trim() === "") {
        alert("Digite uma legenda!");
        return;
    }

    let feed = document.querySelector("main");

    let post = document.createElement("article");

    let usuario = document.createElement("h3");
    usuario.textContent = "Seu perfil";

    let texto = document.createElement("p");
    texto.textContent = legenda;

    let botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "🤍 Curtir";
    botaoCurtir.dataset.curtidas = "0";

    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    let botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";

    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    let contador = document.createElement("p");
    contador.className = "contador";
    contador.textContent = "0 curtidas";

    post.appendChild(usuario);
    post.appendChild(texto);
    post.appendChild(botaoCurtir);
    post.appendChild(botaoComentar);
    post.appendChild(contador);

    feed.prepend(post);

    alert("Publicação criada com sucesso!");
}

// FUNÇÃO PARA SEGUIR USUÁRIOS
function seguir(botao) {
    if (botao.textContent === "Seguir") {
        botao.textContent = "Seguindo";
        botao.style.color = "green";
    } else {
        botao.textContent = "Seguir";
        botao.style.color = "blue";
    }
}

// FUNÇÃO PARA PESQUISAR
function pesquisar() {
    let pesquisa = document.querySelector(
        'input[type="search"]'
    ).value.toLowerCase();

    let publicacoes = document.querySelectorAll("article");

    publicacoes.forEach(function(post) {
        let conteudo = post.textContent.toLowerCase();

        post.style.display = conteudo.includes(pesquisa)
            ? "block"
            : "none";
    });
}
