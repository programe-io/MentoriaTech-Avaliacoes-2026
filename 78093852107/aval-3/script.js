
// ELEMENTOS
const listaPosts = document.getElementById("listaPosts");
const textoPost = document.getElementById("textoPost");
const imagemPost = document.getElementById("imagemPost");
const previewContainer = document.getElementById("previewContainer");

// IMAGEM SELECIONADA

let imagemSelecionada = "";

imagemPost.addEventListener("change", function() {

    const arquivo = this.files[0];

    if (!arquivo) {
        imagemSelecionada = "";
        previewContainer.innerHTML = "";
        return;
    }

    if (!arquivo.type.startsWith("image/")) {
        alert("Selecione uma imagem válida.");
        this.value = "";
        return;
    }

    if (arquivo.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5 MB.");
        this.value = "";
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function(evento) {

        imagemSelecionada = evento.target.result;

        previewContainer.innerHTML = "";

        const img = document.createElement("img");
        img.src = imagemSelecionada;
        img.className = "preview-image";

        previewContainer.appendChild(img);
    };

    leitor.readAsDataURL(arquivo);

});


// PUBLICAR

function publicarPost() {

    const texto = textoPost.value.trim();

    if (!texto && !imagemSelecionada) {
        alert("Adicione um texto ou uma foto! ♡");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const user = document.createElement("div");
    user.className = "post-user";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=47";
    avatar.alt = "Seu perfil";

    const info = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "seu.perfil";

    const horario = document.createElement("small");
    horario.textContent = "Agora mesmo";

    info.append(nome, horario);
    user.append(avatar, info);

    const mais = document.createElement("button");
    mais.className = "more-button";
    mais.textContent = "•••";

    header.append(user, mais);
    post.appendChild(header);

    if (imagemSelecionada) {

        const img = document.createElement("img");

        img.src = imagemSelecionada;
        img.className = "post-image";
        img.alt = "Minha publicação";

        post.appendChild(img);
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const grupo = document.createElement("div");

    const like = document.createElement("button");
    like.className = "like-button";
    like.innerHTML = '<i class="fa-regular fa-heart"></i>';
    like.onclick = function() {
        curtir(this);
    };

    const comment = document.createElement("button");
    comment.innerHTML = '<i class="fa-regular fa-comment"></i>';
    comment.onclick = function() {
        focarComentario(this);
    };

    const share = document.createElement("button");
    share.innerHTML = '<i class="fa-regular fa-paper-plane"></i>';
    share.onclick = function() {
        compartilhar(this);
    };

    grupo.append(like, comment, share);

    const save = document.createElement("button");
    save.className = "save-button";
    save.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
    save.onclick = function() {
        salvar(this);
    };

    actions.append(grupo, save);
    post.appendChild(actions);

    const postInfo = document.createElement("div");
    postInfo.className = "post-info";

    const caption = document.createElement("p");
    caption.className = "caption";

    const username = document.createElement("strong");
    username.textContent = "seu.perfil";

    caption.append(username, document.createTextNode(" " + texto));

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.innerHTML = "Curtido por <strong>você</strong>";

    const commentsLink = document.createElement("button");
    commentsLink.className = "comments-link";
    commentsLink.textContent = "Ver todos os comentários";
    commentsLink.onclick = function() {
        focarComentario(this);
    };

    const commentsList = document.createElement("div");
    commentsList.className = "comments-list";

    const commentInput = document.createElement("div");
    commentInput.className = "comment-input";

    const input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";

    const send = document.createElement("button");
    send.textContent = "Publicar";
    send.onclick = function() {
        comentar(this);
    };

    commentInput.append(input, send);

    postInfo.append(
        likes,
        caption,
        commentsLink,
        commentsList,
        commentInput
    );

    post.appendChild(postInfo);

    listaPosts.prepend(post);

    textoPost.value = "";
    imagemPost.value = "";
    imagemSelecionada = "";
    previewContainer.innerHTML = "";

    salvarFeed();

    post.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CURTIR

function curtir(botao) {

    const icone = botao.querySelector("i");

    botao.classList.toggle("liked");

    if (botao.classList.contains("liked")) {

        icone.className = "fa-solid fa-heart";

    } else {

        icone.className = "fa-regular fa-heart";

    }

    salvarFeed();
}


// COMENTÁRIOS

function focarComentario(botao) {

    const post = botao.closest(".post");

    const campo = post.querySelector(".comment-input input");

    if (campo) {
        campo.focus();
        campo.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


// ADICIONAR COMENTÁRIO

function comentar(botao) {

    const post = botao.closest(".post");

    const input = post.querySelector(".comment-input input");

    const texto = input.value.trim();

    if (!texto) return;

    const comentario = document.createElement("p");

    const nome = document.createElement("strong");
    nome.textContent = "seu.perfil ";

    comentario.append(nome, document.createTextNode(texto));

    post.querySelector(".comments-list").appendChild(comentario);

    input.value = "";

    salvarFeed();
}


// SALVAR PUBLICAÇÃO

function salvar(botao) {

    const icone = botao.querySelector("i");

    botao.classList.toggle("saved");

    if (botao.classList.contains("saved")) {

        icone.className = "fa-solid fa-bookmark";

    } else {

        icone.className = "fa-regular fa-bookmark";

    }

    salvarFeed();
}


// COMPARTILHAR

async function compartilhar(botao) {

    const post = botao.closest(".post");

    const texto = post.querySelector(".caption")?.innerText || "";

    const imagem = post.querySelector(".post-image")?.src || "";

    try {

        if (navigator.share) {

            await navigator.share({
                title: "blush. ♡",
                text: texto,
                url: imagem || window.location.href
            });

        } else {

            await navigator.clipboard.writeText(
                texto + " ♡ " + window.location.href
            );

            alert("Publicação copiada! ♡");

        }

    } catch (erro) {

        if (erro.name !== "AbortError") {
            alert("Não foi possível compartilhar.");
        }

    }
}


// STORIES

function verStory(nome) {

    const modal = document.getElementById("modalStory");

    document.getElementById("storyNome").textContent =
        "@" + nome.toLowerCase();

    modal.classList.add("show");
}

function abrirStories() {

    alert("Em breve você poderá publicar seus próprios stories! ♡");

}

function fecharStory() {

    document.getElementById("modalStory")
        .classList.remove("show");

}


// FECHAR MODAL AO CLICAR FORA

document.getElementById("modalStory").addEventListener(
    "click",
    function(evento) {

        if (evento.target === this) {
            fecharStory();
        }

    }
);


// SEGUIR USUÁRIOS

function seguir(botao) {

    if (botao.textContent === "Seguir") {

        botao.textContent = "Seguindo";
        botao.style.color = "#a99ba0";

    } else {

        botao.textContent = "Seguir";
        botao.style.color = "#c47d91";

    }

}


// EDITAR PERFIL

function editarPerfil() {

    const novoNome = prompt("Digite seu novo nome de usuário:");

    if (novoNome && novoNome.trim()) {

        const nome = novoNome.trim().replace(/^@/, "");

        document.querySelector(".my-profile strong").textContent = nome;

        document.querySelector(".profile-link span").textContent =
            "Meu perfil";

        alert("Perfil atualizado! ♡");

    }

}


// SALVAR FEED NO NAVEGADOR

function salvarFeed() {

    localStorage.setItem(
        "blushFeed",
        listaPosts.innerHTML
    );

}


// CARREGAR PUBLICAÇÕES SALVAS

function carregarFeed() {

    const postsSalvos = localStorage.getItem("blushFeed");

    if (postsSalvos) {

        listaPosts.innerHTML = postsSalvos;

    }

}


// INICIAR

carregarFeed();
