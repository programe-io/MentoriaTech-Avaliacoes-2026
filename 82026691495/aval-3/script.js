
let posts = JSON.parse(localStorage.getItem("vaquejadaPosts")) || [];

function salvarPosts() {
    localStorage.setItem("vaquejadaPosts", JSON.stringify(posts));
}

function criarPost() {
    const titulo = document.getElementById("titulo").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!titulo || !legenda || !imagem) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Digite um link de imagem válido!");
            return;
        }

        posts.unshift({
            id: Date.now(),
            titulo: titulo,
            legenda: legenda,
            imagem: imagem,
            curtidas: 0,
            comentarios: []
        });

        salvarPosts();
        mostrarPosts();

        document.getElementById("titulo").value = "";
        document.getElementById("legenda").value = "";
        document.getElementById("imagem").value = "";

        alert("Publicação realizada com sucesso!");

    } catch {
        alert("Endereço da imagem inválido!");
    }
}

function curtirPost(id) {
    const post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvarPosts();
        mostrarPosts();
    }
}

function comentarPost(id) {
    const campo = document.getElementById("comentario-" + id);
    const texto = campo.value.trim();

    if (!texto) {
        alert("Escreva um comentário!");
        return;
    }

    const post = posts.find(p => p.id === id);

    if (post) {
        post.comentarios.push(texto);
        salvarPosts();
        mostrarPosts();
    }
}

function excluirPost(id) {
    if (confirm("Deseja excluir esta publicação?")) {
        posts = posts.filter(p => p.id !== id);
        salvarPosts();
        mostrarPosts();
    }
}

function mostrarPosts() {
    const lista = document.getElementById("listaPosts");

    lista.innerHTML = "";

    document.getElementById("totalPosts").textContent = posts.length;

    if (posts.length === 0) {
        lista.textContent = "Ainda não existem publicações.";
        return;
    }

    posts.forEach(post => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "🤠 " + post.titulo;

        const foto = document.createElement("img");
        foto.src = post.imagem;
        foto.alt = "Foto de vaquejada";
        foto.onerror = () => {
            foto.alt = "Imagem não encontrada";
        };

        const info = document.createElement("div");
        info.className = "post-info";

        const legenda = document.createElement("p");
        legenda.textContent = post.legenda;

        const curtidas = document.createElement("p");
        curtidas.textContent = "❤️ " + post.curtidas + " curtidas";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.textContent = "❤️ Curtir";
        curtir.onclick = () => curtirPost(post.id);

        const excluir = document.createElement("button");
        excluir.textContent = "🗑 Excluir";
        excluir.onclick = () => excluirPost(post.id);

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const subtitulo = document.createElement("h4");
        subtitulo.textContent = "💬 Comentários";

        comentarios.appendChild(subtitulo);

        post.comentarios.forEach(texto => {
            const p = document.createElement("p");
            p.textContent = "• " + texto;
            comentarios.appendChild(p);
        });

        const campo = document.createElement("input");
        campo.id = "comentario-" + post.id;
        campo.placeholder = "Comente nesta publicação...";

        const enviar = document.createElement("button");
        enviar.textContent = "Enviar";
        enviar.onclick = () => comentarPost(post.id);

        acoes.appendChild(curtir);
        acoes.appendChild(excluir);

        comentarios.appendChild(campo);
        comentarios.appendChild(enviar);

        info.appendChild(legenda);
        info.appendChild(curtidas);
        info.appendChild(acoes);
        info.appendChild(comentarios);

        artigo.appendChild(titulo);
        artigo.appendChild(foto);
        artigo.appendChild(info);

        lista.appendChild(artigo);
    });
}

mostrarPosts();
