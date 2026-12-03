
function curtir(botao) {
    if (botao.classList.contains("liked")) {
        botao.classList.remove("liked");
        botao.innerHTML = "♡";
    } else {
        botao.classList.add("liked");
        botao.innerHTML = "♥";
    }
}

function comentar() {
    let comentario = prompt("Digite seu comentário:");

    if (comentario) {
        alert("Comentário enviado: " + comentario);
    }
}

function publicar() {
    const arquivo = document.getElementById("arquivo");
    const legenda = document.getElementById("legenda").value;

    if (!arquivo.files[0]) {
        alert("Escolha uma foto ou vídeo!");
        return;
    }

    const file = arquivo.files[0];
    const url = URL.createObjectURL(file);

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";
    cabecalho.textContent = "👤 Você";

    let midia;

    if (file.type.startsWith("image/")) {
        midia = document.createElement("img");
        midia.src = url;
    } else if (file.type.startsWith("video/")) {
        midia = document.createElement("video");
        midia.src = url;
        midia.controls = true;
    } else {
        alert("Formato não suportado!");
        URL.revokeObjectURL(url);
        return;
    }

    const acoes = document.createElement("div");
    acoes.className = "actions";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡";
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";
    botaoComentar.onclick = comentar;

    acoes.append(botaoCurtir, botaoComentar);

    const texto = document.createElement("div");
    texto.className = "caption";
    texto.textContent = "Você: " + legenda;

    post.append(cabecalho, midia, acoes, texto);

    document.getElementById("galeria").prepend(post);

    arquivo.value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso!");
}
