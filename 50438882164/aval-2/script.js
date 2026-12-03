
// Função para publicar uma nova postagem
function publicarPost() {

    const texto = document.getElementById("textoPost").value.trim();
    const imagem = document.getElementById("imagemPost").value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const listaPosts = document.getElementById("listaPosts");

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = "Você";

    const mensagem = document.createElement("p");
    mensagem.textContent = texto;

    post.appendChild(titulo);
    post.appendChild(mensagem);

    // Adiciona imagem caso exista um endereço
    if (imagem !== "") {
        const foto = document.createElement("img");
        foto.src = imagem;
        foto.alt = "Imagem da publicação";

        foto.onerror = function () {
            alert("Não foi possível carregar essa imagem.");
            foto.remove();
        };

        post.appendChild(foto);
    }

    // Área de botões
    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ Curtir";
    botaoCurtir.onclick = function () {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";
    botaoComentar.onclick = function () {
        comentar(botaoComentar);
    };

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);

    post.appendChild(acoes);

    // Contador de curtidas
    const contador = document.createElement("p");
    contador.className = "contador";
    contador.textContent = "0 curtidas";

    post.appendChild(contador);

    // Adiciona a postagem no início do feed
    listaPosts.prepend(post);

    // Limpa os campos
    document.getElementById("textoPost").value = "";
    document.getElementById("imagemPost").value = "";

    alert("Publicação realizada com sucesso!");
}


// Função para curtir uma postagem
function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".contador");

    let curtidas = Number(contador.dataset.curtidas || 0);

    if (botao.dataset.curtido === "true") {
        curtidas--;
        botao.dataset.curtido = "false";
        botao.textContent = "❤️ Curtir";
    } else {
        curtidas++;
        botao.dataset.curtido = "true";
        botao.textContent = "💖 Curtido";
    }

    contador.dataset.curtidas = curtidas;
    contador.textContent = curtidas + " curtidas";
}


// Função para comentar uma postagem
function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    const post = botao.closest(".post");

    const novoComentario = document.createElement("p");

    novoComentario.textContent = "💬 Você: " + comentario;

    novoComentario.className = "comentario";

    post.appendChild(novoComentario);
}
