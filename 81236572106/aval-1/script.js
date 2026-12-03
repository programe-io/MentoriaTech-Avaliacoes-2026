
let postagens = JSON.parse(localStorage.getItem("postagens")) || [];

function salvar() {
    localStorage.setItem("postagens", JSON.stringify(postagens));
}

function publicar() {
    const titulo = document.getElementById("titulo").value.trim();
    const conteudo = document.getElementById("conteudo").value.trim();

    if (titulo === "" || conteudo === "") {
        alert("Preencha o título e o conteúdo!");
        return;
    }

    postagens.unshift({
        id: Date.now(),
        titulo: titulo,
        conteudo: conteudo,
        curtidas: 0
    });

    salvar();
    mostrarPostagens();

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";
}

function curtir(id) {
    const post = postagens.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvar();
        mostrarPostagens();
    }
}

function mostrarPostagens() {
    const lista = document.getElementById("lista-posts");

    lista.innerHTML = "";

    if (postagens.length === 0) {
        lista.innerHTML = "<p>Nenhuma postagem ainda. Seja o primeiro!</p>";
        return;
    }

    postagens.forEach(post => {
        const artigo = document.createElement("article");
        artigo.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const conteudo = document.createElement("p");
        conteudo.textContent = post.conteudo;

        const botao = document.createElement("button");
        botao.className = "curtir";
        botao.textContent = `❤️ Curtir (${post.curtidas})`;
        botao.addEventListener("click", () => curtir(post.id));

        artigo.appendChild(titulo);
        artigo.appendChild(conteudo);
        artigo.appendChild(botao);

        lista.appendChild(artigo);
    });
}

mostrarPostagens();
