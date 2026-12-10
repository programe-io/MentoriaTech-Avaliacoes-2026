
const formulario = document.getElementById("formPostagem");
const campoTexto = document.getElementById("textoPostagem");
const lista = document.getElementById("listaPostagens");

let postagens = JSON.parse(
    localStorage.getItem("postagensKeliane") || "[]"
);

function salvar() {
    localStorage.setItem(
        "postagensKeliane",
        JSON.stringify(postagens)
    );
}

function mostrarPostagens() {
    lista.innerHTML = "";

    postagens.forEach((post) => {
        const artigo = document.createElement("article");
        artigo.className = "postagem";

        const cabecalho = document.createElement("div");
        cabecalho.className = "cabecalho-post";

        const imagem = document.createElement("img");
        imagem.src = "https://placehold.co/100x100/54218a/ffffff?text=K";
        imagem.alt = "Perfil de Keliane";

        const identificacao = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = "Keliane";

        const data = document.createElement("p");
        data.className = "data";
        data.textContent = post.data;

        identificacao.append(nome, data);
        cabecalho.append(imagem, identificacao);

        const texto = document.createElement("p");
        texto.className = "texto-post";
        texto.textContent = post.texto;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.textContent = `♥ Curtir (${post.curtidas})`;

        curtir.onclick = () => {
            post.curtidas++;
            salvar();
            mostrarPostagens();
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";

        excluir.onclick = () => {
            postagens = postagens.filter(
                item => item.id !== post.id
            );
            salvar();
            mostrarPostagens();
        };

        acoes.append(curtir, excluir);
        artigo.append(cabecalho, texto, acoes);
        lista.appendChild(artigo);
    });
}

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const texto = campoTexto.value.trim();

    if (!texto) return;

    postagens.unshift({
        id: Date.now(),
        texto: texto,
        data: new Date().toLocaleString("pt-BR"),
        curtidas: 0
    });

    salvar();
    mostrarPostagens();
    campoTexto.value = "";
});

mostrarPostagens();
