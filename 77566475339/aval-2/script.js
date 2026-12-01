
const textoPost = document.getElementById("textoPost");
const imagemPost = document.getElementById("imagemPost");
const publicar = document.getElementById("publicar");
const feed = document.getElementById("feed");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function salvarPosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function renderizarPosts() {
    feed.innerHTML = "";

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const usuario = document.createElement("div");
        usuario.className = "usuario";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = "👤";

        const info = document.createElement("div");

        const nome = document.createElement("div");
        nome.className = "nome";
        nome.textContent = "Você";

        const data = document.createElement("div");
        data.className = "data";
        data.textContent = post.data;

        info.append(nome, data);
        usuario.append(avatar, info);

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "🗑️";
        excluir.onclick = () => excluirPost(post.id);

        header.append(usuario, excluir);

        const conteudo = document.createElement("div");
        conteudo.className = "conteudo";
        conteudo.textContent = post.texto;

        div.append(header, conteudo);

        if (post.imagem) {
            const img = document.createElement("img");
            img.className = "imagem";
            img.src = post.imagem;
            img.alt = "Imagem da publicação";
            img.onerror = () => img.remove();
            div.append(img);
        }

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.className = "acao" + (post.curtiu ? " curtiu" : "");
        curtir.textContent = `❤️ ${post.likes} Curtir`;

        curtir.onclick = () => curtirPost(post.id);

        const comentar = document.createElement("button");
        comentar.className = "acao";
        comentar.textContent = "💬 Comentar";

        comentar.onclick = () => {
            campoComentario.focus();
        };

        acoes.append(curtir, comentar);
        div.append(acoes);

        const comentariosDiv = document.createElement("div");
        comentariosDiv.className = "comentarios";

        post.comentarios.forEach(comentario => {
            const p = document.createElement("div");
            p.className = "comentario";
            p.textContent = "👤 " + comentario;
            comentariosDiv.append(p);
        });

        const area = document.createElement("div");
        area.className = "comentar-area";

        const campoComentario = document.createElement("input");
        campoComentario.placeholder = "Escreva um comentário...";

        const botaoComentario = document.createElement("button");
        botaoComentario.textContent = "Enviar";

        botaoComentario.onclick = () => {
            adicionarComentario(post.id, campoComentario.value);
        };

        campoComentario.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                adicionarComentario(post.id, campoComentario.value);
            }
        });

        area.append(campoComentario, botaoComentario);
        comentariosDiv.append(area);
        div.append(comentariosDiv);

        feed.append(div);
    });
}

publicar.onclick = () => {
    const texto = textoPost.value.trim();
    const imagem = imagemPost.value.trim();

    if (!texto && !imagem) {
        alert("Escreva algo para publicar!");
        return;
    }

    const novoPost = {
        id: Date.now(),
        texto: texto,
        imagem: imagem,
        data: new Date().toLocaleString("pt-BR"),
        likes: 0,
        curtiu: false,
        comentarios: []
    };

    posts.unshift(novoPost);
    salvarPosts();
    renderizarPosts();

    textoPost.value = "";
    imagemPost.value = "";
};

function curtirPost(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.curtiu = !post.curtiu;
    post.likes += post.curtiu ? 1 : -1;

    salvarPosts();
    renderizarPosts();
}

function adicionarComentario(id, texto) {
    if (!texto.trim()) return;

    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.comentarios.push(texto.trim());

    salvarPosts();
    renderizarPosts();
}

function excluirPost(id) {
    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    salvarPosts();
    renderizarPosts();
}

renderizarPosts();
