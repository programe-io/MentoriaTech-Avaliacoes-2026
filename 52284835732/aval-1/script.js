
const formPost = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");
const pesquisa = document.getElementById("pesquisa");
const mensagem = document.getElementById("mensagem");
const semResultados = document.getElementById("semResultados");

let categoriaAtual = "Todas";

// CADASTRAR NOVA PUBLICAÇÃO

formPost.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value;
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !categoria || !descricao) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    const novaData = new Date().toLocaleDateString("pt-BR");

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.categoria = categoria;

    const imagem = document.createElement("div");
    imagem.className = "post-imagem imagem3";
    imagem.textContent = "📝";

    const info = document.createElement("div");
    info.className = "post-info";

    const etiqueta = document.createElement("span");
    etiqueta.className = "categoria";
    etiqueta.textContent = categoria;

    const tituloPost = document.createElement("h3");
    tituloPost.textContent = titulo;

    const texto = document.createElement("p");
    texto.textContent = descricao;

    const rodape = document.createElement("div");
    rodape.className = "post-rodape";

    const data = document.createElement("span");
    data.textContent = novaData;

    const acoes = document.createElement("div");
    acoes.style.display = "flex";
    acoes.style.gap = "12px";

    const curtir = document.createElement("button");
    curtir.className = "curtir";
    curtir.type = "button";
    curtir.textContent = "❤️ 0";

    curtir.addEventListener("click", function() {
        const quantidade = Number(curtir.dataset.likes || 0) + 1;
        curtir.dataset.likes = quantidade;
        curtir.textContent = "❤️ " + quantidade;
    });

    const excluir = document.createElement("button");
    excluir.type = "button";
    excluir.textContent = "🗑️";
    excluir.className = "curtir";
    excluir.title = "Excluir publicação";

    excluir.addEventListener("click", function() {
        post.remove();
        aplicarFiltros();
    });

    acoes.append(curtir, excluir);
    rodape.append(data, acoes);

    info.append(etiqueta, tituloPost, texto, rodape);
    post.append(imagem, info);

    listaPosts.prepend(post);

    formPost.reset();

    mensagem.textContent = "Publicação adicionada com sucesso!";

    aplicarFiltros();
});

// CURTIR PUBLICAÇÕES INICIAIS

document.querySelectorAll(".curtir").forEach(function(botao) {
    botao.addEventListener("click", function() {
        const numero = botao.querySelector("span");

        if (numero) {
            numero.textContent = Number(numero.textContent) + 1;
        }
    });
});

// PESQUISAR PUBLICAÇÕES

pesquisa.addEventListener("input", aplicarFiltros);

// FILTRAR CATEGORIAS

document.querySelectorAll(".filtro").forEach(function(botao) {
    botao.addEventListener("click", function() {

        categoriaAtual = botao.dataset.categoria;

        document.querySelectorAll(".filtro").forEach(function(item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        aplicarFiltros();
    });
});

// APLICAR PESQUISA E FILTROS

function aplicarFiltros() {

    const termo = pesquisa.value.toLowerCase().trim();

    const posts = document.querySelectorAll(".post");

    let encontrados = 0;

    posts.forEach(function(post) {

        const texto = post.textContent.toLowerCase();

        const categoria = post.dataset.categoria ||
            post.querySelector(".categoria").textContent;

        const correspondeTexto = texto.includes(termo);

        const correspondeCategoria =
            categoriaAtual === "Todas" ||
            categoria === categoriaAtual;

        if (correspondeTexto && correspondeCategoria) {
            post.style.display = "flex";
            encontrados++;
        } else {
            post.style.display = "none";
        }
    });

    semResultados.hidden = encontrados !== 0;
}
