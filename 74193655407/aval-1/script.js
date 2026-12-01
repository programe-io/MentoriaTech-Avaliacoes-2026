
const formulario = document.getElementById("formPublicacao");
const lista = document.getElementById("listaPublicacoes");
const pesquisa = document.getElementById("pesquisa");

let usuario = localStorage.getItem("noDeLetrasUsuario") || "";

let publicacoes = JSON.parse(
    localStorage.getItem("noDeLetrasPublicacoes") || "null"
);

if (!publicacoes) {
    publicacoes = [
        {
            id: 1,
            autor: "Ana Martins",
            titulo: "O silêncio das palavras",
            categoria: "Poesia",
            texto: "Existem palavras que moram no silêncio,\ne sentimentos que só a poesia consegue traduzir.",
            curtidas: 12,
            comentarios: []
        },
        {
            id: 2,
            autor: "Pedro Oliveira",
            titulo: "Um novo começo",
            categoria: "Reflexão",
            texto: "Cada dia é uma nova página.\nCabe a nós decidir qual história queremos escrever.",
            curtidas: 8,
            comentarios: []
        },
        {
            id: 3,
            autor: "Mariana Costa",
            titulo: "A biblioteca esquecida",
            categoria: "Conto",
            texto: "Naquela pequena cidade existia uma biblioteca onde cada livro guardava um segredo.",
            curtidas: 15,
            comentarios: []
        }
    ];

    salvarPublicacoes();
}

let categoriaAtual = "Todos";

function salvarPublicacoes() {
    localStorage.setItem(
        "noDeLetrasPublicacoes",
        JSON.stringify(publicacoes)
    );
}

function renderizarPublicacoes() {
    lista.replaceChildren();

    const termo = pesquisa.value.toLowerCase();

    const filtradas = publicacoes.filter(post => {
        const correspondeCategoria =
            categoriaAtual === "Todos" ||
            post.categoria === categoriaAtual;

        const correspondePesquisa =
            post.titulo.toLowerCase().includes(termo) ||
            post.autor.toLowerCase().includes(termo) ||
            post.texto.toLowerCase().includes(termo);

        return correspondeCategoria && correspondePesquisa;
    });

    if (filtradas.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.textContent = "Nenhuma publicação encontrada.";
        lista.appendChild(mensagem);
        return;
    }

    filtradas.forEach(post => {
        const card = document.createElement("article");
        card.className = "post";

        const categoria = document.createElement("span");
        categoria.className = "post-category";
        categoria.textContent = post.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = post.titulo;

        const texto = document.createElement("p");
        texto.textContent = post.texto;

        const autor = document.createElement("div");
        autor.className = "author";
        autor.textContent = "Escrito por " + post.autor;

        const acoes = document.createElement("div");
        acoes.className = "post-actions";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️ Curtir (" + post.curtidas + ")";
        botaoCurtir.addEventListener("click", () => curtir(post.id));

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "💬 Comentar";
        botaoComentar.addEventListener("click", () => {
            const campo = document.getElementById("comentario-" + post.id);
            campo.focus();
        });

        acoes.append(botaoCurtir, botaoComentar);

        const comentarios = document.createElement("div");
        comentarios.className = "comments";

        post.comentarios.forEach(comentario => {
            const item = document.createElement("p");
            item.className = "comment-item";
            item.textContent = comentario.autor + ": " + comentario.texto;
            comentarios.appendChild(item);
        });

        const campoComentario = document.createElement("input");
        campoComentario.id = "comentario-" + post.id;
        campoComentario.placeholder = "Escreva um comentário...";

        const enviarComentario = document.createElement("button");
        enviarComentario.textContent = "Enviar comentário";
        enviarComentario.style.marginTop = "10px";

        enviarComentario.addEventListener("click", () => {
            adicionarComentario(post.id);
        });

        comentarios.append(campoComentario, enviarComentario);

        card.append(categoria, titulo, texto, autor, acoes, comentarios);
        lista.appendChild(card);
    });
}

function curtir(id) {
    const post = publicacoes.find(p => p.id === id);

    if (post) {
        post.curtidas++;
        salvarPublicacoes();
        renderizarPublicacoes();
    }
}

function adicionarComentario(id) {
    const post = publicacoes.find(p => p.id === id);
    const campo = document.getElementById("comentario-" + id);

    if (!usuario) {
        alert("Entre com seu nome antes de comentar!");
        mostrarLogin();
        return;
    }

    if (!campo.value.trim()) {
        alert("Digite um comentário.");
        return;
    }

    post.comentarios.push({
        autor: usuario,
        texto: campo.value.trim()
    });

    salvarPublicacoes();
    renderizarPublicacoes();
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!usuario) {
        alert("Entre na plataforma antes de publicar!");
        mostrarLogin();
        return;
    }

    const titulo = document.getElementById("titulo").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (titulo.length < 3 || texto.length < 5) {
        alert("Informe um título e um texto válido.");
        return;
    }

    const novaPublicacao = {
        id: Date.now(),
        autor: usuario,
        titulo: titulo,
        categoria: document.getElementById("categoria").value,
        texto: texto,
        curtidas: 0,
        comentarios: []
    };

    publicacoes.unshift(novaPublicacao);

    salvarPublicacoes();
    formulario.reset();

    categoriaAtual = "Todos";

    document.querySelectorAll(".filter").forEach(botao => {
        botao.classList.remove("active");
    });

    document.querySelector(".filter").classList.add("active");

    renderizarPublicacoes();

    alert("Sua publicação foi realizada com sucesso!");

    document.getElementById("explorar").scrollIntoView({
        behavior: "smooth"
    });
});

function filtrar(categoria, botao) {
    categoriaAtual = categoria;

    document.querySelectorAll(".filter").forEach(item => {
        item.classList.remove("active");
    });

    botao.classList.add("active");

    renderizarPublicacoes();
}

pesquisa.addEventListener("input", renderizarPublicacoes);

function mostrarLogin() {
    document.getElementById("modalLogin").style.display = "flex";
}

function fecharLogin() {
    document.getElementById("modalLogin").style.display = "none";
}

function entrar() {
    const nome = document.getElementById("nomeUsuario").value.trim();

    if (nome.length < 2) {
        document.getElementById("mensagemLogin").textContent =
            "Digite um nome com pelo menos 2 caracteres.";
        return;
    }

    usuario = nome;

    localStorage.setItem("noDeLetrasUsuario", usuario);

    fecharLogin();

    alert("Bem-vindo(a), " + usuario + "!");

    renderizarPublicacoes();
}

renderizarPublicacoes();
