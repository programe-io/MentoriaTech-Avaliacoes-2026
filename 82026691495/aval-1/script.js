
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function salvarPosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function adicionarPost() {
    let titulo = document.getElementById("titulo").value.trim();
    let conteudo = document.getElementById("conteudo").value.trim();

    if (titulo === "" || conteudo === "") {
        alert("Preencha o título e o conteúdo!");
        return;
    }

    let novoPost = {
        id: Date.now(),
        titulo: titulo,
        conteudo: conteudo,
        curtidas: 0
    };

    posts.unshift(novoPost);

    salvarPosts();
    mostrarPosts();

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    alert("Publicação adicionada com sucesso!");
}

function mostrarPosts() {
    let lista = document.getElementById("listaPosts");

    lista.innerHTML = "";

    if (posts.length === 0) {
        lista.textContent = "Nenhuma publicação ainda.";
        return;
    }

    posts.forEach(post => {
        let artigo = document.createElement("article");
        artigo.className = "post";

        let titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        let conteudo = document.createElement("p");
        conteudo.textContent = post.conteudo;

        let curtidas = document.createElement("p");
        curtidas.textContent = "❤️ " + post.curtidas + " curtidas";

        let botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "Curtir";
        botaoCurtir.onclick = () => curtirPost(post.id);

        let botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.onclick = () => excluirPost(post.id);

        artigo.appendChild(titulo);
        artigo.appendChild(conteudo);
        artigo.appendChild(curtidas);
        artigo.appendChild(botaoCurtir);
        artigo.appendChild(botaoExcluir);

        lista.appendChild(artigo);
    });
}

function curtirPost(id) {
    let post = posts.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvarPosts();
        mostrarPosts();
    }
}

function excluirPost(id) {
    if (confirm("Deseja excluir esta publicação?")) {
        posts = posts.filter(post => post.id !== id);
        salvarPosts();
        mostrarPosts();
    }
}

mostrarPosts();
