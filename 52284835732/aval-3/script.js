
const formulario = document.getElementById("formPublicacao");
const lista = document.getElementById("listaPublicacoes");

// CADASTRAR NOVA PUBLICAÇÃO
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = document.getElementById("textoPublicacao").value.trim();
    const imagem = document.getElementById("imagemPublicacao").value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // Criando a postagem
    const post = document.createElement("article");
    post.classList.add("post");

    // Cabeçalho
    const cabecalho = document.createElement("div");
    cabecalho.classList.add("post-header");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = "U";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Você";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora mesmo";

    usuario.appendChild(nome);
    usuario.appendChild(tempo);

    cabecalho.appendChild(avatar);
    cabecalho.appendChild(usuario);

    // Texto
    const conteudo = document.createElement("p");
    conteudo.classList.add("post-text");
    conteudo.textContent = texto;

    post.appendChild(cabecalho);
    post.appendChild(conteudo);

    // Imagem opcional
    if (imagem !== "") {

        const foto = document.createElement("img");

        foto.classList.add("post-image");
        foto.src = imagem;
        foto.alt = "Imagem da publicação";

        foto.onerror = function() {
            foto.remove();
            alert("Não foi possível carregar essa imagem.");
        };

        post.appendChild(foto);
    }

    // Botões de ação
    const acoes = document.createElement("div");
    acoes.classList.add("post-actions");

    const curtir = document.createElement("button");
    curtir.classList.add("like-button");
    curtir.type = "button";
    curtir.innerHTML = "♡ Curtir <span>0</span>";

    const comentar = document.createElement("button");
    comentar.classList.add("comment-button");
    comentar.type = "button";
    comentar.textContent = "💬 Comentar";

    acoes.appendChild(curtir);
    acoes.appendChild(comentar);

    // Área de comentários
    const comentarios = document.createElement("div");
    comentarios.classList.add("comments");

    post.appendChild(acoes);
    post.appendChild(comentarios);

    // Adicionando ao início do feed
    lista.prepend(post);

    // Limpando o formulário
    formulario.reset();

    alert("Publicação realizada com sucesso!");

});

// CURTIR E COMENTAR
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const post = botao.closest(".post");

    if (!post) return;

    // AÇÃO DE CURTIR
    if (botao.classList.contains("like-button")) {

        const contador = botao.querySelector("span");
        let quantidade = Number(contador.textContent);

        if (botao.classList.contains("liked")) {

            quantidade--;

            botao.classList.remove("liked");
            botao.innerHTML = "♡ Curtir ";

        } else {

            quantidade++;

            botao.classList.add("liked");
            botao.innerHTML = "♥ Curtido ";

        }

        const novoContador = document.createElement("span");
        novoContador.textContent = quantidade;

        botao.appendChild(novoContador);
    }

    // AÇÃO DE COMENTAR
    if (botao.classList.contains("comment-button")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("p");

            novoComentario.classList.add("comment-item");

            novoComentario.textContent =
                "Você: " + comentario.trim();

            const area = post.querySelector(".comments");

            area.appendChild(novoComentario);
        }
    }

});
