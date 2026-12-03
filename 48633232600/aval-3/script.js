
// ======================================
// INSTAGRAM CLONE - JAVASCRIPT
// ======================================

// BANCO DE DADOS LOCAL
let publicacoes = JSON.parse(
    localStorage.getItem("instagram_posts") || "[]"
);

let seguindo = JSON.parse(
    localStorage.getItem("instagram_seguindo") || "[]"
);

let stories = [
    "joaosilva",
    "maria",
    "pedro",
    "lucas",
    "ana",
    "carolina"
];

// SALVAR DADOS
function salvarDados() {
    localStorage.setItem(
        "instagram_posts",
        JSON.stringify(publicacoes)
    );

    localStorage.setItem(
        "instagram_seguindo",
        JSON.stringify(seguindo)
    );
}

// ======================================
// PUBLICAÇÕES
// ======================================

function criarPublicacao() {
    const imagem = document
        .getElementById("imagem").value.trim();

    const legenda = document
        .getElementById("legenda").value.trim();

    if (!imagem && !legenda) {
        alert("Escreva algo ou adicione uma imagem!");
        return;
    }

    const novaPublicacao = {
        id: Date.now(),
        usuario: "meu_perfil",
        imagem: imagem,
        legenda: legenda,
        curtidas: 0,
        curtido: false,
        comentarios: [],
        data: new Date().toLocaleString("pt-BR")
    };

    publicacoes.unshift(novaPublicacao);

    salvarDados();
    renderizarFeed();

    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    document.getElementById("formulario")
        .classList.add("hidden");
}

// ======================================
// RENDERIZAR FEED
// ======================================

function renderizarFeed() {
    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    publicacoes.forEach((post) => {
        const card = document.createElement("div");

        card.className = "post";

        // CABEÇALHO
        const header = document.createElement("div");

        header.className = "post-header";

        const avatar = document.createElement("div");

        avatar.className = "avatar";

        avatar.textContent =
            post.usuario.substring(0, 2).toUpperCase();

        const nome = document.createElement("strong");

        nome.textContent = post.usuario;

        header.append(avatar, nome);

        card.appendChild(header);

        // IMAGEM
        if (post.imagem) {
            const img = document.createElement("img");

            img.src = post.imagem;
            img.className = "post-image";
            img.alt = "Publicação de " + post.usuario;

            img.onerror = () => img.remove();

            card.appendChild(img);
        }

        // BOTÕES
        const actions = document.createElement("div");

        actions.className = "post-actions";

        const curtir = document.createElement("button");

        curtir.textContent = post.curtido ? "❤️" : "🤍";

        curtir.onclick = () => curtirPost(post.id);

        const comentar = document.createElement("button");

        comentar.textContent = "💬";

        comentar.onclick = () => comentarPost(post.id);

        actions.append(curtir, comentar);

        card.appendChild(actions);

        // CONTEÚDO
        const content = document.createElement("div");

        content.className = "post-content";

        const likes = document.createElement("strong");

        likes.textContent = post.curtidas + " curtidas";

        const legenda = document.createElement("p");

        const usuario = document.createElement("strong");

        usuario.textContent = post.usuario + " ";

        legenda.append(
            usuario,
            document.createTextNode(post.legenda)
        );

        content.append(likes, legenda);

        card.appendChild(content);

        // COMENTÁRIOS
        const comentarios = document.createElement("div");

        comentarios.className = "comments";

        post.comentarios.forEach(texto => {
            const p = document.createElement("p");

            p.textContent = texto;

            comentarios.appendChild(p);
        });

        card.appendChild(comentarios);

        // FORMULÁRIO
        const form = document.createElement("form");

        form.className = "comment-form";

        const input = document.createElement("input");

        input.placeholder = "Adicione um comentário...";

        const enviar = document.createElement("button");

        enviar.textContent = "Publicar";

        form.onsubmit = (event) => {
            event.preventDefault();

            if (!input.value.trim()) return;

            post.comentarios.push(
                "Você: " + input.value.trim()
            );

            salvarDados();
            renderizarFeed();
        };

        form.append(input, enviar);

        card.appendChild(form);

        feed.appendChild(card);
    });
}

// ======================================
// CURTIDAS
// ======================================

function curtirPost(id) {
    const post = publicacoes.find(p => p.id === id);

    if (!post) return;

    post.curtido = !post.curtido;

    post.curtidas += post.curtido ? 1 : -1;

    salvarDados();

    renderizarFeed();
}

// ======================================
// COMENTÁRIOS
// ======================================

function comentarPost(id) {
    const post = publicacoes.find(p => p.id === id);

    if (!post) return;

    const texto = prompt("Escreva seu comentário:");

    if (!texto || !texto.trim()) return;

    post.comentarios.push("Você: " + texto.trim());

    salvarDados();

    renderizarFeed();
}

// ======================================
// EXCLUIR PUBLICAÇÃO
// ======================================

function excluirPost(id) {
    const confirmar = confirm(
        "Deseja excluir esta publicação?"
    );

    if (!confirmar) return;

    publicacoes = publicacoes.filter(
        post => post.id !== id
    );

    salvarDados();

    renderizarFeed();
}

// ======================================
// STORIES
// ======================================

function carregarStories() {
    const container = document.getElementById("stories");

    if (!container) return;

    container.innerHTML = "";

    stories.forEach(nome => {
        const story = document.createElement("div");

        story.className = "story";

        const avatar = document.createElement("div");

        avatar.className = "story-avatar";

        avatar.textContent = nome.substring(0, 2).toUpperCase();

        const texto = document.createElement("span");

        texto.textContent = nome;

        story.append(avatar, texto);

        story.onclick = () => {
            alert("Você abriu o story de @" + nome);
        };

        container.appendChild(story);
    });
}

// ======================================
// SEGUIR USUÁRIOS
// ======================================

function seguirUsuario(nome) {
    if (seguindo.includes(nome)) {
        seguindo = seguindo.filter(u => u !== nome);

        alert("Você deixou de seguir @" + nome);
    } else {
        seguindo.push(nome);

        alert("Você começou a seguir @" + nome);
    }

    salvarDados();
}

// ======================================
// PESQUISAR
// ======================================

function pesquisarUsuario(texto) {
    const resultado = publicacoes.filter(post =>
        post.usuario.toLowerCase().includes(
            texto.toLowerCase()
        )
    );

    console.log("Resultados:", resultado);

    return resultado;
}

// ======================================
// MODO ESCURO
// ======================================

function alternarTema() {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "instagram_dark",
        document.body.classList.contains("dark")
    );
}

// ======================================
// ABRIR FORMULÁRIO
// ======================================

function mostrarFormulario() {
    document
        .getElementById("formulario")
        .classList.toggle("hidden");
}

// ======================================
// INICIALIZAÇÃO
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    if (
        localStorage.getItem("instagram_dark") === "true"
    ) {
        document.body.classList.add("dark");
    }

    renderizarFeed();

    carregarStories();

    console.log("Instagram Clone iniciado!");
});
