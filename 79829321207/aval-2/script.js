
// Criar publicação
function publicarPost() {
    const texto = document.getElementById("textoPost");
    const lista = document.getElementById("listaPosts");

    if (texto.value.trim() === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "U";

    const usuario = document.createElement("div");
    const nome = document.createElement("strong");
    nome.textContent = "Meu Perfil";

    const data = document.createElement("small");
    data.textContent = "Agora";

    usuario.append(nome, data);
    cabecalho.append(avatar, usuario);

    const mensagem = document.createElement("p");
    mensagem.textContent = texto.value.trim();

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "❤️ Curtir";
    curtirBtn.addEventListener("click", () => curtir(curtirBtn));

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬 Comentar";
    comentarBtn.addEventListener("click", () =>
        mostrarComentario(comentarBtn)
    );

    acoes.append(curtirBtn, comentarBtn);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(cabecalho, mensagem, acoes, comentarios);

    lista.prepend(post);

    texto.value = "";
}

// Curtir publicação
function curtir(botao) {
    if (botao.dataset.curtido === "true") {
        botao.dataset.curtido = "false";
        botao.textContent = "❤️ Curtir";
    } else {
        botao.dataset.curtido = "true";
        botao.textContent = "💖 Curtido";
    }
}

// Comentar publicação
function mostrarComentario(botao) {
    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    if (area.querySelector("input")) {
        area.querySelector("input").focus();
        return;
    }

    const input = document.createElement("input");
    input.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.addEventListener("click", function() {
        if (input.value.trim() === "") return;

        const comentario = document.createElement("div");
        comentario.className = "comentario-item";
        comentario.textContent = "Você: " + input.value.trim();

        area.append(comentario);
        input.value = "";
    });

    area.append(input, enviar);
}
