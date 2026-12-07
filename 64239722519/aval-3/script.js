
// SISTEMA DE CURTIDAS
function curtir(botao) {
    const contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    curtidas++;

    contador.textContent = curtidas;
}

// PESQUISAR ARTIGOS
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase();

    const artigos = document.querySelectorAll(".card");

    artigos.forEach(function(artigo) {

        const conteudo = artigo.textContent.toLowerCase();

        if (conteudo.includes(texto)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }

    });

});

// ADICIONAR NOVOS ARTIGOS
function adicionarArtigo() {

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!titulo || !descricao) {
        alert("Preencha o título e a descrição!");
        return;
    }

    const novoArtigo = document.createElement("article");

    novoArtigo.className = "card";

    const foto = document.createElement("img");
    foto.src = imagem || "https://placehold.co/600x400?text=Blog+Conecta";
    foto.alt = titulo;

    const conteudo = document.createElement("div");
    conteudo.className = "conteudo";

    const tituloElemento = document.createElement("h3");
    tituloElemento.textContent = titulo;

    const descricaoElemento = document.createElement("p");
    descricaoElemento.textContent = descricao;

    const botao = document.createElement("button");
    botao.textContent = "❤️ Curtir ";

    const contador = document.createElement("span");
    contador.textContent = "0";

    botao.appendChild(contador);
    botao.onclick = function() {
        curtir(botao);
    };

    conteudo.append(tituloElemento, descricaoElemento, botao);
    novoArtigo.append(foto, conteudo);

    document.getElementById("lista-artigos")
        .prepend(novoArtigo);

    // Limpar formulário
    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("imagem").value = "";

    alert("Artigo publicado com sucesso!");
}
