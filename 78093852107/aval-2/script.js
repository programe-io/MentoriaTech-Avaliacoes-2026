
/* PUBLICAR */

function publicarPost() {

    const texto = document.getElementById("textoPost").value.trim();
    const imagem = document.getElementById("imagemPost").value.trim();

    if (!texto) {
        alert("Escreva alguma coisa antes de publicar! ♡");
        return;
    }

    // Validar imagem
    let urlImagem = "";

    if (imagem) {
        try {
            const url = new URL(imagem);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

            urlImagem = url.href;

        } catch {
            alert("Digite um link de imagem válido.");
            return;
        }
    }

    const post = document.createElement("article");
    post.className = "post";

    // Cabeçalho
    const header = document.createElement("div");
    header.className = "post-header";

    const usuario = document.createElement("div");
    usuario.className = "user-info";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "V";

    const info = document.createElement("div");

    const nome = document.createElement("h3");
    nome.textContent = "Você";

    const horario = document.createElement("small");
    horario.textContent = "Agora mesmo";

    info.append(nome, horario);
    usuario.append(avatar, info);
    header.append(usuario);

    // Texto
    const descricao = document.createElement("p");
    descricao.className = "descricao";
    descricao.textContent = texto;

    post.append(header, descricao);

    // Imagem opcional
    if (urlImagem) {

        const img = document.createElement("img");

        img.src = urlImagem;
        img.alt = "Imagem da publicação";
        img.className = "imagem-publicacao";

        img.onerror = function() {
            img.remove();
        };

        post.append(img);
    }

    // Botões
    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const curtirBtn = document.createElement("button");
    curtirBtn.innerHTML = '♡ <span>0</span>';
    curtirBtn.onclick = function() {
        curtir(this);
    };

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "♧ Comentar";
    comentarBtn.onclick = function() {
        mostrarComentario(this);
    };

    const compartilharBtn = document.createElement("button");
    compartilharBtn.textContent = "↗ Compartilhar";
    compartilharBtn.onclick = function() {
        compartilhar(this);
    };

    acoes.append(curtirBtn, comentarBtn, compartilharBtn);
    post.append(acoes);

    // Área de comentários
    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";
    comentarios.style.display = "none";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";
    enviar.onclick = function() {
        adicionarComentario(this);
    };

    const lista = document.createElement("div");
    lista.className = "lista-comentarios";

    comentarios.append(input, enviar, lista);
    post.append(comentarios);

    // Adicionar ao feed
    document.getElementById("listaPosts").prepend(post);

    // Limpar campos
    document.getElementById("textoPost").value = "";
    document.getElementById("imagemPost").value = "";

    // Ir até a publicação
    post.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


/* CURTIR */

function curtir(botao) {

    const contador = botao.querySelector("span");

    let numero = Number(contador.textContent);

    if (botao.classList.contains("liked")) {

        numero--;

        botao.classList.remove("liked");
        botao.innerHTML = '♡ <span>' + numero + '</span>';

    } else {

        numero++;

        botao.classList.add("liked");
        botao.innerHTML = '♥ <span>' + numero + '</span>';

    }
}


/* MOSTRAR COMENTÁRIOS */

function mostrarComentario(botao) {

    const post = botao.closest(".post");

    const area = post.querySelector(".comentarios");

    area.style.display =
        area.style.display === "none" ? "block" : "none";
}


/* ADICIONAR COMENTÁRIO */

function adicionarComentario(botao) {

    const area = botao.closest(".comentarios");

    const input = area.querySelector("input");

    const texto = input.value.trim();

    if (!texto) {
        return;
    }

    const comentario = document.createElement("p");

    comentario.textContent = "♡ Você: " + texto;

    area.querySelector(".lista-comentarios")
        .appendChild(comentario);

    input.value = "";
}


/* COMPARTILHAR */

async function compartilhar(botao) {

    const post = botao.closest(".post");

    const texto = post.querySelector(".descricao").textContent;

    try {

        if (navigator.share) {

            await navigator.share({
                title: "SocialFeed",
                text: texto
            });

        } else if (navigator.clipboard) {

            await navigator.clipboard.writeText(texto);

            alert("Publicação copiada com carinho! ♡");

        } else {

            alert("Compartilhamento não disponível.");

        }

    } catch (erro) {

        if (erro.name !== "AbortError") {
            alert("Não foi possível compartilhar.");
        }

    }
}
