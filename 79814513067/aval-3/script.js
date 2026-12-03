
// INSTAGRAM CLONE - JAVASCRIPT

// CURTIR PUBLICAÇÕES
function like(element) {
    const post = element.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = parseInt(
        likes.dataset.count || "1250"
    );

    if (element.classList.contains("active")) {
        element.classList.remove("active");
        element.textContent = "♡";
        quantidade--;
    } else {
        element.classList.add("active");
        element.textContent = "♥";
        quantidade++;
    }

    likes.dataset.count = quantidade;
    likes.textContent = quantidade.toLocaleString("pt-BR") + " curtidas";
}


// COMENTÁRIOS
function comment(element) {
    const post = element.closest(".post");

    const comentario = prompt("Digite seu comentário:");

    if (!comentario || !comentario.trim()) return;

    const novoComentario = document.createElement("p");

    novoComentario.className = "caption";
    
    const usuario = document.createElement("strong");
    usuario.textContent = "meu_perfil ";

    novoComentario.appendChild(usuario);
    novoComentario.appendChild(
        document.createTextNode(comentario)
    );

    post.appendChild(novoComentario);
}


// SEGUIR USUÁRIOS
document.querySelectorAll(".profile button").forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#888";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#0095f6";
        }
    });
});


// PESQUISAR
function pesquisar() {
    const busca = prompt("Quem você deseja pesquisar?");

    if (!busca) return;

    const usuarios = document.querySelectorAll(
        ".post-header strong"
    );

    let encontrado = false;

    usuarios.forEach(usuario => {
        if (
            usuario.textContent.toLowerCase().includes(
                busca.toLowerCase()
            )
        ) {
            usuario.closest(".post").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            encontrado = true;
        }
    });

    if (!encontrado) {
        alert("Usuário não encontrado!");
    }
}


// CRIAR PUBLICAÇÃO
function criarPost() {
    const legenda = prompt("Digite a legenda da publicação:");

    if (!legenda || !legenda.trim()) return;

    const imagem = prompt("Cole o endereço da imagem:");

    if (!imagem || !imagem.trim()) return;

    const feed = document.querySelector(".feed");

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const foto = document.createElement("img");
    foto.src = "https://i.pravatar.cc/100?img=12";

    const nome = document.createElement("strong");
    nome.textContent = "meu_perfil";

    cabecalho.append(foto, nome);

    const img = document.createElement("img");
    img.className = "post-image";
    img.src = imagem;
    img.alt = "Publicação";

    img.onerror = () => {
        alert("Não foi possível carregar essa imagem.");
        post.remove();
    };

    const acoes = document.createElement("div");
    acoes.className = "actions";

    const curtir = document.createElement("span");
    curtir.className = "like";
    curtir.textContent = "♡";
    curtir.onclick = function() {
        like(this);
    };

    const comentar = document.createElement("span");
    comentar.textContent = "💬";
    comentar.onclick = function() {
        comment(this);
    };

    const compartilhar = document.createElement("span");
    compartilhar.textContent = "➤";

    acoes.append(curtir, comentar, compartilhar);

    const curtidas = document.createElement("strong");
    curtidas.className = "likes";
    curtidas.dataset.count = "0";
    curtidas.textContent = "0 curtidas";

    const descricao = document.createElement("p");
    descricao.className = "caption";

    const usuario = document.createElement("strong");
    usuario.textContent = "meu_perfil ";

    descricao.append(usuario, document.createTextNode(legenda));

    post.append(
        cabecalho,
        img,
        acoes,
        curtidas,
        descricao
    );

    feed.insertBefore(post, feed.querySelector(".stories").nextSibling);

    alert("Publicação criada com sucesso!");
}


// STORIES
document.querySelectorAll(".story").forEach(story => {
    story.addEventListener("click", () => {
        const nome = story.querySelector("p").textContent;

        alert("Você está visualizando o story de " + nome);
    });
});


// NOTIFICAÇÕES
function notificacoes() {
    alert("❤️ Você não tem novas notificações!");
}


// MENU INTERATIVO
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", event => {
        const texto = link.textContent.trim();

        if (texto.includes("Pesquisar")) {
            event.preventDefault();
            pesquisar();
        }

        if (texto.includes("Criar")) {
            event.preventDefault();
            criarPost();
        }

        if (texto.includes("Notificações")) {
            event.preventDefault();
            notificacoes();
        }
    });
});

console.log("Instagram Clone iniciado!");
