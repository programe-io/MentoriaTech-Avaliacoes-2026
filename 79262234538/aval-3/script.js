
function publicar() {
    const usuario = document.getElementById("usuario").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!usuario || !legenda) {
        alert("Preencha o nome e a legenda!");
        return;
    }

    if (imagem && !/^https?:\/\//i.test(imagem)) {
        alert("Digite um link de imagem válido!");
        return;
    }

    const feed = document.getElementById("feed");

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🧤";

    const nome = document.createElement("strong");
    nome.textContent = usuario;

    cabecalho.append(avatar, nome);
    post.appendChild(cabecalho);

    if (imagem) {
        const foto = document.createElement("img");
        foto.className = "foto-post";
        foto.src = imagem;
        foto.alt = "Foto publicada por " + usuario;
        foto.onerror = function() {
            foto.remove();
            alert("Não foi possível carregar essa imagem.");
        };
        post.appendChild(foto);
    }

    const texto = document.createElement("p");
    texto.innerHTML = "";
    const legendaSegura = document.createElement("span");
    legendaSegura.textContent = legenda;

    const nomeLegenda = document.createElement("strong");
    nomeLegenda.textContent = usuario + " ";

    texto.append(nomeLegenda, legendaSegura);

    const botoes = document.createElement("div");
    botoes.className = "botoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "❤️ Curtir";
    curtirBtn.onclick = function() {
        curtir(curtirBtn);
    };

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬 Comentar";
    comentarBtn.onclick = function() {
        comentar(comentarBtn);
    };

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    botoes.append(curtirBtn, comentarBtn);
    post.append(botoes, texto, comentarios);

    feed.prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("imagem").value = "";
}

function curtir(botao) {
    if (botao.dataset.curtido === "sim") {
        botao.dataset.curtido = "nao";
        botao.textContent = "❤️ Curtir";
    } else {
        botao.dataset.curtido = "sim";
        botao.textContent = "💖 Curtido";
    }
}

function comentar(botao) {
    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    const texto = prompt("Escreva seu comentário:");

    if (texto && texto.trim()) {
        const comentario = document.createElement("p");
        comentario.className = "comentario";
        comentario.textContent = "💬 " + texto.trim();

        area.appendChild(comentario);
    }
}

function compartilhar() {
    alert("Compartilhe sua paixão pelos goleiros! 🧤⚽");
}
