
let posts = [];

function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || mensagem === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const novoPost = {
        nome: nome,
        mensagem: mensagem,
        curtidas: 0,
        comentarios: []
    };

    posts.unshift(novoPost);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";

    mostrarPosts();
}

function curtir(index) {
    posts[index].curtidas++;
    mostrarPosts();
}

function comentar(index) {
    const texto = document.getElementById("comentario-" + index).value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    posts[index].comentarios.push(texto);

    mostrarPosts();
}

function mostrarPosts() {
    const area = document.getElementById("publicacoes");

    area.innerHTML = "";

    posts.forEach((post, index) => {
        const artigo = document.createElement("div");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "👤 " + post.nome;

        const texto = document.createElement("p");
        texto.textContent = post.mensagem;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️ Curtir (" + post.curtidas + ")";
        botaoCurtir.onclick = () => curtir(index);

        acoes.appendChild(botaoCurtir);

        const tituloComentarios = document.createElement("h4");
        tituloComentarios.textContent = "Comentários";

        const campo = document.createElement("input");
        campo.id = "comentario-" + index;
        campo.placeholder = "Escreva um comentário...";

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "Comentar";
        botaoComentar.onclick = () => comentar(index);

        artigo.appendChild(titulo);
        artigo.appendChild(texto);
        artigo.appendChild(acoes);
        artigo.appendChild(tituloComentarios);
        artigo.appendChild(campo);
        artigo.appendChild(botaoComentar);

        post.comentarios.forEach(comentario => {
            const item = document.createElement("div");
            item.className = "comentario";
            item.textContent = "💬 " + comentario;
            artigo.appendChild(item);
        });

        area.appendChild(artigo);
    });
}
