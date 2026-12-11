
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || mensagem === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const publicacoes = document.getElementById("publicacoes");

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = "🧤 " + nome;

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "👍 Curtir 0";
    curtirBtn.onclick = function() {
        let quantidade = Number(curtirBtn.dataset.likes || 0);
        quantidade++;
        curtirBtn.dataset.likes = quantidade;
        curtirBtn.textContent = "👍 Curtir " + quantidade;
    };

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬 Comentar";
    comentarBtn.onclick = function() {
        adicionarComentario(comentarios);
    };

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    acoes.append(curtirBtn, comentarBtn);
    post.append(titulo, texto, acoes, comentarios);

    publicacoes.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
}

function curtir(botao) {
    const numero = botao.querySelector("span");
    numero.textContent = Number(numero.textContent) + 1;
}

function comentar(botao) {
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    adicionarComentario(comentarios);
}

function adicionarComentario(area) {
    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const comentario = document.createElement("p");
        comentario.className = "comentario";
        comentario.textContent = "💬 " + texto.trim();

        area.appendChild(comentario);
    }
}
