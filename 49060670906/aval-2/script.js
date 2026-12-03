
const campoTexto = document.getElementById("texto");
const campoImagem = document.getElementById("imagem");
const listaPosts = document.getElementById("lista-posts");

// FUNÇÃO PARA PUBLICAR
function publicarPost() {

    const texto = campoTexto.value.trim();
    const imagem = campoImagem.value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.classList.add("post");

    // CABEÇALHO
    const cabecalho = document.createElement("div");
    cabecalho.classList.add("post-cabecalho");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = "N";

    const usuario = document.createElement("div");
    usuario.classList.add("usuario");

    const nome = document.createElement("h4");
    nome.textContent = "Ananda";

    const horario = document.createElement("span");
    horario.textContent = "Agora";

    usuario.appendChild(nome);
    usuario.appendChild(horario);

    cabecalho.appendChild(avatar);
    cabecalho.appendChild(usuario);

    // TEXTO
    const mensagem = document.createElement("p");
    mensagem.classList.add("post-texto");
    mensagem.textContent = texto;

    post.appendChild(cabecalho);
    post.appendChild(mensagem);

    // IMAGEM OPCIONAL
    if (imagem !== "") {

        const foto = document.createElement("img");

        foto.classList.add("post-imagem");
        foto.src = imagem;
        foto.alt = "Imagem da publicação";

        foto.onerror = function() {
            foto.remove();
            alert("Não foi possível carregar a imagem.");
        };

        post.appendChild(foto);
    }

    // AÇÕES
    const acoes = document.createElement("div");
    acoes.classList.add("acoes");

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡ Curtir (0)";

    botaoCurtir.onclick = function() {
        curtirPost(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "♧ Comentar";

    botaoComentar.onclick = function() {
        mostrarComentario(botaoComentar);
    };

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.onclick = function() {
        excluirPost(botaoExcluir);
    };

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);
    acoes.appendChild(botaoExcluir);

    // COMENTÁRIOS
    const comentarios = document.createElement("div");
    comentarios.classList.add("area-comentarios");

    post.appendChild(acoes);
    post.appendChild(comentarios);

    listaPosts.prepend(post);

    campoTexto.value = "";
    campoImagem.value = "";

    alert("Publicação realizada com sucesso!");
}

// FUNÇÃO CURTIR
function curtirPost(botao) {

    let curtidas = Number(botao.dataset.curtidas || 0);

    const jaCurtiu = botao.dataset.curtido === "true";

    if (jaCurtiu) {
        curtidas--;
        botao.dataset.curtido = "false";
        botao.classList.remove("curtido");
    } else {
        curtidas++;
        botao.dataset.curtido = "true";
        botao.classList.add("curtido");
    }

    botao.dataset.curtidas = curtidas;

    botao.textContent = jaCurtiu
        ? "♡ Curtir (" + curtidas + ")"
        : "♥ Curtir (" + curtidas + ")";
}

// FUNÇÃO COMENTAR
function mostrarComentario(botao) {

    const area = botao.closest(".post")
        .querySelector(".area-comentarios");

    const formulario = document.createElement("div");
    formulario.classList.add("comentario-input");

    const entrada = document.createElement("input");
    entrada.type = "text";
    entrada.placeholder = "Escreva um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.onclick = function() {

        const texto = entrada.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("div");
        comentario.classList.add("comentario");

        const autor = document.createElement("strong");
        autor.textContent = "Ananda: ";

        const conteudo = document.createElement("span");
        conteudo.textContent = texto;

        comentario.appendChild(autor);
        comentario.appendChild(conteudo);

        area.insertBefore(comentario, formulario);

        formulario.remove();
    };

    formulario.appendChild(entrada);
    formulario.appendChild(enviar);

    area.appendChild(formulario);

    entrada.focus();
}

// FUNÇÃO EXCLUIR
function excluirPost(botao) {

    const confirmar = confirm(
        "Tem certeza que deseja excluir esta publicação?"
    );

    if (confirmar) {
        botao.closest(".post").remove();
    }
}

// CURTIR E COMENTAR NA PUBLICAÇÃO INICIAL
document.querySelectorAll(".botao-curtir").forEach(function(botao) {
    botao.dataset.curtidas = "0";
    botao.dataset.curtido = "false";
});
