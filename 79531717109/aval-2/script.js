
// Criar uma publicação
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !mensagem) {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar pequeno";
    avatar.textContent = "👤";

    const usuario = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const horario = document.createElement("small");
    horario.textContent = "Agora";

    usuario.append(titulo, horario);
    cabecalho.append(avatar, usuario);

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    post.append(cabecalho, texto);

    if (imagem) {
        try {
            const url = new URL(imagem);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

            const foto = document.createElement("img");
            foto.src = url.href;
            foto.alt = "Imagem da publicação";
            foto.className = "post-imagem";

            foto.onerror = () => foto.remove();
            post.append(foto);
        } catch {
            alert("Informe uma URL de imagem válida.");
            return;
        }
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ Curtir ";

    const contador = document.createElement("span");
    contador.textContent = "0";

    botaoCurtir.append(contador);
    botaoCurtir.onclick = () => curtir(botaoCurtir);

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";
    botaoComentar.onclick = () => comentar(botaoComentar);

    acoes.append(botaoCurtir, botaoComentar);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(acoes, comentarios);

    document.getElementById("publicacoes")
        .prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
    document.getElementById("imagem").value = "";
}

// Curtir publicação
function curtir(botao) {
    const contador = botao.querySelector("span");
    let total = Number(contador.textContent);

    if (botao.classList.contains("curtiu")) {
        total--;
        botao.classList.remove("curtiu");
    } else {
        total++;
        botao.classList.add("curtiu");
    }

    contador.textContent = total;
}

// Comentar publicação
function comentar(botao) {
    const comentario = prompt("Digite seu comentário:");

    if (!comentario || !comentario.trim()) {
        return;
    }

    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    const novoComentario = document.createElement("div");
    novoComentario.className = "comentario";
    novoComentario.textContent = comentario.trim();

    area.appendChild(novoComentario);
}
