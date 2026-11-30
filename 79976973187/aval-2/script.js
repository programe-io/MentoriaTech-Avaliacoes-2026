
function publicar() {
    const usuario = document.getElementById("usuario").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (usuario === "" || texto === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const feed = document.getElementById("feed");

    const post = document.createElement("article");
    post.className = "post";

    const avatar = usuario.substring(0, 2).toUpperCase();

    const perfil = document.createElement("div");
    perfil.className = "perfil";

    const avatarDiv = document.createElement("div");
    avatarDiv.className = "avatar";
    avatarDiv.textContent = avatar;

    const dados = document.createElement("div");

    const nome = document.createElement("h3");
    nome.textContent = usuario;

    const horario = document.createElement("small");
    horario.textContent = "Agora";

    dados.append(nome, horario);
    perfil.append(avatarDiv, dados);

    const mensagem = document.createElement("p");
    mensagem.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "❤️ Curtir ";

    const contador = document.createElement("span");
    contador.textContent = "0";

    curtirBtn.append(contador);

    curtirBtn.onclick = function() {
        curtir(curtirBtn);
    };

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬 Comentar";
    comentarBtn.onclick = function() {
        mostrarComentario(comentarBtn);
    };

    acoes.append(curtirBtn, comentarBtn);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(perfil, mensagem, acoes, comentarios);

    feed.prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("texto").value = "";
}

function curtir(botao) {
    const contador = botao.querySelector("span");
    let total = Number(contador.textContent);

    contador.textContent = total + 1;
}

function mostrarComentario(botao) {
    const area = botao.closest(".post")
        .querySelector(".comentarios");

    if (area.querySelector("input")) return;

    const campo = document.createElement("input");
    campo.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.onclick = function() {
        const texto = campo.value.trim();

        if (texto === "") return;

        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.textContent = texto;

        area.append(comentario);

        campo.remove();
        enviar.remove();
    };

    area.append(campo, enviar);
}
