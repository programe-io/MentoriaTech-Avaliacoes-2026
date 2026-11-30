
function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    let quantidade = Number(contador.dataset.total || 0);

    if (botao.dataset.curtido === "sim") {
        quantidade--;
        botao.dataset.curtido = "nao";
        botao.innerHTML = "👍 Curtir";
    } else {
        quantidade++;
        botao.dataset.curtido = "sim";
        botao.innerHTML = "💙 Curtido";
    }

    contador.dataset.total = quantidade;
    contador.innerHTML = "❤️ " + quantidade + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const campo = post.querySelector(".campo-comentario input");
    const area = post.querySelector(".comentarios");

    if (campo.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const novo = document.createElement("p");
    novo.textContent = "👤 Visitante: " + campo.value;

    area.appendChild(novo);
    campo.value = "";
}

function focarComentario(botao) {
    const post = botao.closest(".post");
    post.querySelector(".campo-comentario input").focus();
}

function compartilhar() {
    alert("Publicação compartilhada! 🎮");
}

function publicar() {
    const titulo = document.getElementById("titulo").value.trim();
    const imagem = document.getElementById("imagem").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (!titulo || !imagem || !texto) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Endereço inválido");
        }

        const post = document.createElement("article");
        post.className = "post";

        const autor = document.createElement("div");
        autor.className = "autor";

        const nome = document.createElement("strong");
        nome.textContent = titulo;

        const imagemPost = document.createElement("img");
        imagemPost.className = "imagem-post";
        imagemPost.src = url.href;
        imagemPost.alt = titulo;

        const descricao = document.createElement("p");
        descricao.textContent = texto;

        const contador = document.createElement("div");
        contador.className = "contador";

        const likes = document.createElement("span");
        likes.className = "likes";
        likes.textContent = "❤️ 0 curtidas";

        contador.appendChild(likes);

        const botoes = document.createElement("div");
        botoes.className = "botoes";

        const curtirBtn = document.createElement("button");
        curtirBtn.textContent = "👍 Curtir";
        curtirBtn.onclick = function() {
            curtir(this);
        };

        const comentarBtn = document.createElement("button");
        comentarBtn.textContent = "💬 Comentar";
        comentarBtn.onclick = function() {
            focarComentario(this);
        };

        const compartilharBtn = document.createElement("button");
        compartilharBtn.textContent = "↗ Compartilhar";
        compartilharBtn.onclick = compartilhar;

        botoes.append(curtirBtn, comentarBtn, compartilharBtn);

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const campo = document.createElement("div");
        campo.className = "campo-comentario";

        const input = document.createElement("input");
        input.placeholder = "Escreva um comentário...";

        const enviar = document.createElement("button");
        enviar.textContent = "Enviar";
        enviar.onclick = function() {
            comentar(this);
        };

        campo.append(input, enviar);

        autor.appendChild(nome);

        post.append(
            autor,
            descricao,
            imagemPost,
            contador,
            botoes,
            comentarios,
            campo
        );

        document.getElementById("feed").prepend(post);

        document.getElementById("titulo").value = "";
        document.getElementById("imagem").value = "";
        document.getElementById("texto").value = "";

        alert("Publicação criada com sucesso! 🎮");

    } catch (erro) {
        alert("Digite um link de imagem válido!");
    }
}
