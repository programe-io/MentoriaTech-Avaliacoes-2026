
let posts = [];

function criarPost() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (nome === "" || texto === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const novoPost = {
        id: Date.now(),
        nome: nome,
        texto: texto,
        imagem: imagem,
        curtidas: 0,
        comentarios: []
    };

    posts.unshift(novoPost);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";

    mostrarPosts();
}

function curtirPost(id) {
    const post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        mostrarPosts();
    }
}

function comentarPost(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        post.comentarios.push(comentario.trim());
        mostrarPosts();
    }
}

function mostrarPosts() {
    const feed = document.getElementById("lista-posts");

    feed.innerHTML = "";

    posts.forEach(post => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "👤 " + post.nome;

        const texto = document.createElement("p");
        texto.textContent = post.texto;

        artigo.appendChild(titulo);
        artigo.appendChild(texto);

        if (post.imagem) {
            const foto = document.createElement("img");
            foto.src = post.imagem;
            foto.alt = "Imagem da publicação";
            artigo.appendChild(foto);
        }

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.textContent = `❤️ Curtir (${post.curtidas})`;
        curtir.onclick = () => curtirPost(post.id);

        const comentar = document.createElement("button");
        comentar.textContent = "💬 Comentar";
        comentar.onclick = () => comentarPost(post.id);

        acoes.append(curtir, comentar);
        artigo.appendChild(acoes);

        const areaComentarios = document.createElement("div");
        areaComentarios.className = "comentarios";

        const tituloComentarios = document.createElement("h4");
        tituloComentarios.textContent = "Comentários:";
        areaComentarios.appendChild(tituloComentarios);

        post.comentarios.forEach(comentario => {
            const item = document.createElement("p");
            item.className = "comentario";
            item.textContent = comentario;
            areaComentarios.appendChild(item);
        });

        artigo.appendChild(areaComentarios);
        feed.appendChild(artigo);
    });
}
