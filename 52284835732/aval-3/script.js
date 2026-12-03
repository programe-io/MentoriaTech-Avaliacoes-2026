
const formPost = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");
const mensagem = document.getElementById("mensagem");
const feedVazio = document.getElementById("feedVazio");

// CRIAR BOTÃO DE EXCLUIR NOS POSTS INICIAIS

function prepararPostagens() {
    document.querySelectorAll(".post").forEach(function(post) {
        adicionarBotaoExcluir(post);
    });
}

function adicionarBotaoExcluir(post) {
    const acoes = post.querySelector(".post-actions");

    if (!acoes || acoes.querySelector(".btn-excluir")) {
        return;
    }

    const excluir = document.createElement("button");
    excluir.type = "button";
    excluir.className = "btn-excluir";
    excluir.textContent = "🗑️ Excluir";

    acoes.appendChild(excluir);
}

prepararPostagens();

// PUBLICAR NOVA POSTAGEM

formPost.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = document.getElementById("textoPost").value.trim();
    const imagem = document.getElementById("imagemPost").value.trim();

    if (texto === "") {
        mensagem.textContent = "Escreva alguma coisa antes de publicar!";
        return;
    }

    const post = document.createElement("article");
    post.className = "card post";

    // CABEÇALHO DO POST

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const usuario = document.createElement("div");
    usuario.className = "user";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "V";

    const identificacao = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Visitante";

    const data = document.createElement("span");
    data.textContent = "Agora mesmo";

    identificacao.append(nome, data);
    usuario.append(avatar, identificacao);
    cabecalho.appendChild(usuario);

    // TEXTO DA PUBLICAÇÃO

    const conteudo = document.createElement("div");
    conteudo.className = "post-text";

    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;

    conteudo.appendChild(paragrafo);

    // IMAGEM OPCIONAL

    if (imagem !== "") {
        const foto = document.createElement("img");

        foto.className = "post-image";
        foto.src = imagem;
        foto.alt = "Imagem da publicação";
        foto.loading = "lazy";

        conteudo.appendChild(foto);
    }

    // BOTÕES DE AÇÃO

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const curtir = document.createElement("button");
    curtir.type = "button";
    curtir.className = "btn-curtir";
    curtir.innerHTML = "❤️ Curtir <span>0</span>";

    const comentar = document.createElement("button");
    comentar.type = "button";
    comentar.className = "btn-comentar";
    comentar.textContent = "💬 Comentar";

    acoes.append(curtir, comentar);

    // ÁREA DE COMENTÁRIOS

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(cabecalho, conteudo, acoes, comentarios);

    adicionarBotaoExcluir(post);

    listaPosts.prepend(post);

    formPost.reset();

    mensagem.textContent = "Publicação realizada com sucesso!";

    atualizarFeed();
});

// INTERAÇÕES DOS POSTS

listaPosts.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const post = botao.closest(".post");

    if (!post) return;

    // CURTIR

    if (botao.classList.contains("btn-curtir")) {

        const numero = botao.querySelector("span");

        if (numero) {
            numero.textContent = Number(numero.textContent) + 1;
        }
    }

    // COMENTAR

    if (botao.classList.contains("btn-comentar")) {
        abrirComentarios(post);
    }

    // EXCLUIR

    if (botao.classList.contains("btn-excluir")) {
        post.remove();
        atualizarFeed();
    }
});

// ABRIR ÁREA DE COMENTÁRIOS

function abrirComentarios(post) {

    const area = post.querySelector(".comentarios");

    if (area.querySelector(".form-comentario")) {
        area.querySelector("input").focus();
        return;
    }

    const formulario = document.createElement("form");
    formulario.className = "form-comentario";

    const campo = document.createElement("input");
    campo.type = "text";
    campo.placeholder = "Escreva um comentário...";
    campo.required = true;

    const enviar = document.createElement("button");
    enviar.type = "submit";
    enviar.textContent = "Enviar";

    formulario.append(campo, enviar);

    const lista = document.createElement("div");
    lista.className = "lista-comentarios";

    area.append(formulario, lista);

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const texto = campo.value.trim();

        if (!texto) return;

        const comentario = document.createElement("p");
        comentario.textContent = "Visitante: " + texto;

        lista.appendChild(comentario);

        formulario.reset();
    });

    campo.focus();
}

// ATUALIZAR FEED

function atualizarFeed() {
    const quantidade = listaPosts.querySelectorAll(".post").length;

    feedVazio.hidden = quantidade > 0;
}
