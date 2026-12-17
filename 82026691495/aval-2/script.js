
let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || [];

function salvar() {
    localStorage.setItem(
        "publicacoes",
        JSON.stringify(publicacoes)
    );
}

function criarPost() {
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!legenda || !imagem) {
        alert("Preencha a legenda e o link da imagem!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Informe um link válido de imagem.");
            return;
        }

        publicacoes.unshift({
            id: Date.now(),
            legenda: legenda,
            imagem: imagem,
            curtidas: 0,
            comentarios: []
        });

        salvar();
        mostrarPosts();

        document.getElementById("legenda").value = "";
        document.getElementById("imagem").value = "";

        alert("Publicação criada com sucesso!");

    } catch {
        alert("Digite um endereço de imagem válido!");
    }
}

function curtir(id) {
    const post = publicacoes.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvar();
        mostrarPosts();
    }
}

function comentar(id) {
    const campo = document.getElementById("comentario-" + id);
    const texto = campo.value.trim();

    if (!texto) {
        alert("Digite um comentário!");
        return;
    }

    const post = publicacoes.find(p => p.id === id);

    if (post) {
        post.comentarios.push(texto);
        salvar();
        mostrarPosts();
    }
}

function excluir(id) {
    if (confirm("Deseja excluir esta publicação?")) {
        publicacoes = publicacoes.filter(p => p.id !== id);
        salvar();
        mostrarPosts();
    }
}

function mostrarPosts() {
    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    document.getElementById("totalPosts").textContent =
        publicacoes.length;

    publicacoes.forEach(post => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "@luizsamuel";

        const foto = document.createElement("img");
        foto.src = post.imagem;
        foto.alt = "Publicação de Luiz Samuel";
        foto.onerror = () => {
            foto.alt = "Não foi possível carregar a imagem";
        };

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️ Curtir";
        botaoCurtir.onclick = () => curtir(post.id);

        const contador = document.createElement("p");
        contador.textContent = post.curtidas + " curtidas";

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "🗑 Excluir";
        botaoExcluir.onclick = () => excluir(post.id);

        const legenda = document.createElement("p");
        legenda.className = "legenda";
        legenda.textContent = "@luizsamuel: " + post.legenda;

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const tituloComentarios = document.createElement("h4");
        tituloComentarios.textContent = "Comentários";

        comentarios.appendChild(tituloComentarios);

        post.comentarios.forEach(texto => {
            const comentario = document.createElement("p");
            comentario.textContent = "💬 " + texto;
            comentarios.appendChild(comentario);
        });

        const campo = document.createElement("input");
        campo.id = "comentario-" + post.id;
        campo.placeholder = "Escreva um comentário...";

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "Enviar";
        botaoComentar.onclick = () => comentar(post.id);

        acoes.appendChild(botaoCurtir);
        acoes.appendChild(botaoExcluir);
        acoes.appendChild(contador);

        comentarios.appendChild(campo);
        comentarios.appendChild(botaoComentar);

        artigo.appendChild(titulo);
        artigo.appendChild(foto);
        artigo.appendChild(acoes);
        artigo.appendChild(legenda);
        artigo.appendChild(comentarios);

        feed.appendChild(artigo);
    });
}

mostrarPosts();
