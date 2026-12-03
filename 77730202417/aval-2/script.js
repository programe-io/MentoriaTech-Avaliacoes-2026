
function likePost(button) {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = parseInt(likes.dataset.count || "125");

    if (button.classList.contains("liked")) {
        button.classList.remove("liked");
        button.classList.replace("fas", "far");
        quantidade--;
    } else {
        button.classList.add("liked");
        button.classList.replace("far", "fas");
        quantidade++;
    }

    likes.dataset.count = quantidade;
    likes.textContent = quantidade + " curtidas";
}

function follow(button) {
    if (button.textContent === "Seguir") {
        button.textContent = "Seguindo";
        button.style.color = "#888";
    } else {
        button.textContent = "Seguir";
        button.style.color = "#6854e8";
    }
}

function commentPost(button) {
    const comentario = prompt("Escreva seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário publicado: " + comentario);
    }
}

function addPost() {
    const input = document.getElementById("postInput");
    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const posts = document.getElementById("posts");

    const novoPost = document.createElement("article");
    novoPost.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const foto = document.createElement("img");
    foto.src = "https://i.pravatar.cc/100?img=12";
    foto.alt = "Perfil Rennan";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "rennan";

    const horario = document.createElement("small");
    horario.textContent = "Agora";

    usuario.append(nome, horario);
    cabecalho.append(foto, usuario);

    const informacoes = document.createElement("div");
    informacoes.className = "post-info";

    const curtidas = document.createElement("strong");
    curtidas.className = "likes";
    curtidas.dataset.count = "0";
    curtidas.textContent = "0 curtidas";

    const legenda = document.createElement("p");

    const autor = document.createElement("strong");
    autor.textContent = "rennan ";

    legenda.append(autor, document.createTextNode(texto));

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const grupo = document.createElement("div");

    const coracao = document.createElement("i");
    coracao.className = "far fa-heart like-btn";
    coracao.addEventListener("click", function() {
        likePost(this);
    });

    grupo.append(coracao);
    acoes.append(grupo);

    informacoes.append(curtidas, legenda);
    novoPost.append(cabecalho, acoes, informacoes);

    posts.prepend(novoPost);

    input.value = "";

    alert("Sua publicação foi criada!");
}

// Stories
document.querySelectorAll(".story").forEach(story => {
    story.addEventListener("click", () => {
        alert("Você abriu um story!");
    });
});
