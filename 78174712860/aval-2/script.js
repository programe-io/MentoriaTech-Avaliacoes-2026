
// ELEMENTOS DO HTML
const nome = document.getElementById("nome");
const mensagem = document.getElementById("mensagem");
const btnPublicar = document.getElementById("btnPublicar");
const listaPosts = document.getElementById("listaPosts");
const ano = document.getElementById("ano");

// MOSTRAR ANO ATUAL
ano.textContent = new Date().getFullYear();


// FUNÇÃO PARA CRIAR PUBLICAÇÃO
function criarPost() {

    const nomeUsuario = nome.value.trim();
    const texto = mensagem.value.trim();

    if (nomeUsuario === "" || texto === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    // CRIAR ELEMENTO DO POST
    const post = document.createElement("article");
    post.className = "post";

    // CABEÇALHO
    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = nomeUsuario.charAt(0).toUpperCase();

    const dados = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.textContent = nomeUsuario;

    const data = document.createElement("small");
    data.textContent = "Publicado agora";

    dados.append(titulo, data);
    cabecalho.append(avatar, dados);

    // TEXTO DA PUBLICAÇÃO
    const textoPost = document.createElement("p");
    textoPost.className = "texto-post";
    textoPost.textContent = texto;

    // ÁREA DE AÇÕES
    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.className = "curtir";
    botaoCurtir.innerHTML = "♡ Curtir <span>0</span>";

    const botaoExcluir = document.createElement("button");
    botaoExcluir.className = "excluir";
    botaoExcluir.textContent = "Excluir";

    acoes.append(botaoCurtir, botaoExcluir);

    // ÁREA DE COMENTÁRIOS
    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    const campoComentario = document.createElement("input");
    campoComentario.type = "text";
    campoComentario.placeholder = "Escreva um comentário...";

    const botaoComentar = document.createElement("button");
    botaoComentar.className = "comentar";
    botaoComentar.textContent = "Enviar";

    const listaComentarios = document.createElement("div");
    listaComentarios.className = "lista-comentarios";

    comentarios.append(
        campoComentario,
        botaoComentar,
        listaComentarios
    );

    // JUNTAR ELEMENTOS
    post.append(
        cabecalho,
        textoPost,
        acoes,
        comentarios
    );

    // ADICIONAR AO FEED
    listaPosts.prepend(post);

    // LIMPAR CAMPOS
    nome.value = "";
    mensagem.value = "";
}


// BOTÃO PUBLICAR
btnPublicar.addEventListener("click", criarPost);


// CURTIR, COMENTAR E EXCLUIR
listaPosts.addEventListener("click", function(event) {

    const botao = event.target;

    // CURTIR PUBLICAÇÃO
    if (botao.classList.contains("curtir")) {

        const contador = botao.querySelector("span");

        let curtidas = Number(contador.textContent);

        if (botao.classList.contains("ativo")) {
            curtidas--;
            botao.classList.remove("ativo");
            botao.firstChild.textContent = "♡ Curtir ";
        } else {
            curtidas++;
            botao.classList.add("ativo");
            botao.firstChild.textContent = "♥ Curtido ";
        }

        contador.textContent = curtidas;
    }

    // COMENTAR PUBLICAÇÃO
    if (botao.classList.contains("comentar")) {

        const area = botao.closest(".comentarios");

        const campo = area.querySelector("input");
        const lista = area.querySelector(".lista-comentarios");

        const texto = campo.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.textContent = texto;

        lista.appendChild(comentario);

        campo.value = "";
    }

    // EXCLUIR PUBLICAÇÃO
    if (botao.classList.contains("excluir")) {

        const confirmar = confirm(
            "Deseja excluir esta publicação?"
        );

        if (confirmar) {
            botao.closest(".post").remove();
        }
    }

});

