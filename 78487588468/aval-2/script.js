
// MINI FEED SOCIAL - VLOG DO IUCK

const formulario = document.getElementById("formPostagem");
const campoTexto = document.getElementById("textoPostagem");
const lista = document.getElementById("listaPostagens");

let postagens = JSON.parse(
    localStorage.getItem("vlogPostagens") || "[]"
);

// SALVAR PUBLICAÇÕES
function salvarPostagens() {
    localStorage.setItem(
        "vlogPostagens",
        JSON.stringify(postagens)
    );
}

// CRIAR PUBLICAÇÃO
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = campoTexto.value.trim();

    if (!texto) return;

    const postagem = {
        id: Date.now(),
        autor: "Vlog do Iuck",
        texto: texto,
        data: new Date().toLocaleString("pt-BR"),
        curtidas: 0,
        comentarios: []
    };

    postagens.unshift(postagem);

    salvarPostagens();
    mostrarPostagens();

    campoTexto.value = "";
});

// MOSTRAR PUBLICAÇÕES
function mostrarPostagens() {

    lista.innerHTML = "";

    postagens.forEach(function(post) {

        const artigo = document.createElement("div");
        artigo.className = "postagem";

        const titulo = document.createElement("h3");
        titulo.textContent = post.autor;

        const data = document.createElement("p");
        data.className = "data";
        data.textContent = post.data;

        const texto = document.createElement("p");
        texto.textContent = post.texto;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        // CURTIR
        const curtir = document.createElement("button");
        curtir.textContent = "♥ Curtir (" + post.curtidas + ")";

        curtir.addEventListener("click", function() {
            post.curtidas++;
            salvarPostagens();
            mostrarPostagens();
        });

        // COMENTAR
        const comentar = document.createElement("button");
        comentar.textContent = "Comentar";

        comentar.addEventListener("click", function() {
            const comentario = prompt("Escreva seu comentário:");

            if (comentario && comentario.trim()) {
                post.comentarios.push(comentario.trim());
                salvarPostagens();
                mostrarPostagens();
            }
        });

        // EXCLUIR
        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {
            postagens = postagens.filter(
                item => item.id !== post.id
            );

            salvarPostagens();
            mostrarPostagens();
        });

        acoes.appendChild(curtir);
        acoes.appendChild(comentar);
        acoes.appendChild(excluir);

        // COMENTÁRIOS
        const areaComentarios = document.createElement("div");
        areaComentarios.className = "comentarios";

        post.comentarios.forEach(function(comentario) {
            const item = document.createElement("p");
            item.className = "comentario";
            item.textContent = comentario;
            areaComentarios.appendChild(item);
        });

        artigo.appendChild(titulo);
        artigo.appendChild(data);
        artigo.appendChild(texto);
        artigo.appendChild(acoes);
        artigo.appendChild(areaComentarios);

        lista.appendChild(artigo);
    });
}

// CARREGAR PUBLICAÇÕES SALVAS
mostrarPostagens();
