
const posts = document.getElementById("posts");

// CURTIDAS
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("like")) {
        const button = event.target;
        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let count = Number(likes.dataset.count || likes.textContent.match(/\d+/)?.[0] || 0);

        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.classList.replace("fa-solid", "fa-regular");
            count--;
        } else {
            button.classList.add("liked");
            button.classList.replace("fa-regular", "fa-solid");
            count++;
        }

        likes.dataset.count = count;
        likes.textContent = count + " curtidas";
    }
});

// COMENTÁRIOS
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("send-comment")) {
        const post = event.target.closest(".post");
        const input = post.querySelector(".comment-input");
        const area = post.querySelector(".comments");

        const texto = input.value.trim();

        if (!texto) return;

        const comentario = document.createElement("p");
        const autor = document.createElement("strong");

        autor.textContent = "rennan ";
        comentario.append(autor, document.createTextNode(texto));

        area.appendChild(comentario);
        input.value = "";
    }
});

// SEGUIR
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("follow")) {
        const button = event.target;

        if (button.textContent === "Seguir") {
            button.textContent = "Seguindo";
            button.style.color = "#888";
        } else {
            button.textContent = "Seguir";
            button.style.color = "#405de6";
        }
    }
});

// CRIAR PUBLICAÇÃO
function createPost() {
    const caption = document.getElementById("caption");
    const photo = document.getElementById("photo");

    const texto = caption.value.trim();
    const arquivo = photo.files[0];

    if (!texto && !arquivo) {
        alert("Adicione uma foto ou escreva uma legenda!");
        return;
    }

    const novoPost = document.createElement("article");
    novoPost.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-user";

    const imagemPerfil = document.createElement("img");
    imagemPerfil.src = "https://i.pravatar.cc/100?img=12";

    const dados = document.createElement("div");
    const nome = document.createElement("strong");
    nome.textContent = "rennan";

    const horario = document.createElement("small");
    horario.textContent = "Agora";

    dados.append(nome, horario);
    cabecalho.append(imagemPerfil, dados);

    const acoes = document.createElement("div");
    acoes.className = "actions";

    const grupo = document.createElement("div");
    const coracao = document.createElement("i");
    coracao.className = "fa-regular fa-heart like";
    grupo.append(coracao);

    acoes.append(grupo);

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

    const comentarios = document.createElement("div");
    comentarios.className = "comments";

    const input = document.createElement("input");
    input.className = "comment-input";
    input.placeholder = "Adicione um comentário...";

    const botao = document.createElement("button");
    botao.className = "send-comment";
    botao.textContent = "Publicar";

    informacoes.append(curtidas, legenda, comentarios, input, botao);

    novoPost.append(cabecalho);

    if (arquivo) {
        const imagem = document.createElement("img");
        imagem.className = "post-photo";
        imagem.alt = "Foto publicada";

        const leitor = new FileReader();

        leitor.onload = function(e) {
            imagem.src = e.target.result;
        };

        leitor.readAsDataURL(arquivo);
        novoPost.append(imagem);
    }

    novoPost.append(acoes, informacoes);
    posts.prepend(novoPost);

    caption.value = "";
    photo.value = "";
}

// STORIES
document.querySelectorAll(".story").forEach(story => {
    story.addEventListener("click", () => {
        alert("Story selecionado!");
    });
});
