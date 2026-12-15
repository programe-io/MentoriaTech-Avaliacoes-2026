
// Função para criar uma nova publicação

function publicar() {

    const texto = document.getElementById("texto").value;
    const imagem = document.getElementById("imagem").value;

    const postagens = document.getElementById("postagens");

    if (texto.trim() === "") {
        alert("Digite um texto para publicar!");
        return;
    }

    // Criar postagem
    const post = document.createElement("article");

    post.className = "post";

    // Nome do usuário
    const nome = document.createElement("h3");
    nome.textContent = "Você";

    // Texto da publicação
    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;

    post.appendChild(nome);
    post.appendChild(paragrafo);

    // Adicionar imagem se existir
    if (imagem.trim() !== "") {

        try {
            const url = new URL(imagem);

            if (url.protocol !== "https:" && url.protocol !== "http:") {
                alert("Informe um endereço de imagem válido.");
                return;
            }

            const img = document.createElement("img");

            img.src = url.href;
            img.alt = "Imagem da publicação";

            post.appendChild(img);

        } catch {
            alert("Informe um endereço de imagem válido.");
            return;
        }
    }

    // Área de botões
    const botoes = document.createElement("div");

    botoes.className = "botoes";

    // Botão curtir
    const botaoCurtir = document.createElement("button");

    botaoCurtir.innerHTML = '❤️ Curtir <span>0</span>';

    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    // Botão comentar
    const botaoComentar = document.createElement("button");

    botaoComentar.textContent = "💬 Comentar";

    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    botoes.appendChild(botaoCurtir);
    botoes.appendChild(botaoComentar);

    post.appendChild(botoes);

    // Área de comentários
    const comentarios = document.createElement("div");

    comentarios.className = "comentarios";

    post.appendChild(comentarios);

    // Adicionar postagem ao feed
    postagens.prepend(post);

    // Limpar campos
    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";
}


// Função para curtir uma publicação

function curtir(botao) {

    const contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    quantidade++;

    contador.textContent = quantidade;
}


// Função para comentar

function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    const post = botao.closest(".post");

    const areaComentarios = post.querySelector(".comentarios");

    const novoComentario = document.createElement("p");

    novoComentario.textContent = "Você: " + comentario;

    areaComentarios.appendChild(novoComentario);
}
