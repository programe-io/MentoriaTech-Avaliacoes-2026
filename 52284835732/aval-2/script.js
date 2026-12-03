
const formulario = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value;
    const texto = document.getElementById("texto").value.trim();

    if (!titulo || !categoria || !texto) {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    // Criando o cartão da publicação
    const card = document.createElement("article");
    card.classList.add("card-post");

    const informacoes = document.createElement("div");
    informacoes.classList.add("post-info");

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("categoria");
    etiqueta.textContent = categoria;

    const tituloPost = document.createElement("h3");
    tituloPost.textContent = titulo;

    const dataPost = document.createElement("p");
    dataPost.classList.add("data");
    dataPost.textContent =
        new Date().toLocaleDateString("pt-BR");

    const textoPost = document.createElement("p");
    textoPost.textContent = texto;

    // Organizando os elementos
    informacoes.appendChild(etiqueta);
    informacoes.appendChild(tituloPost);
    informacoes.appendChild(dataPost);
    informacoes.appendChild(textoPost);

    card.appendChild(informacoes);

    // Adicionando no início da lista
    listaPosts.prepend(card);

    // Limpando o formulário
    formulario.reset();

    mensagem.textContent =
        "Publicação adicionada com sucesso!";

});
