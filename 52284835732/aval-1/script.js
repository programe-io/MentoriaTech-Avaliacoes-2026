
const formulario = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value;
    const texto = document.getElementById("texto").value.trim();

    if (titulo === "" || categoria === "" || texto === "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    const novoPost = document.createElement("article");
    novoPost.classList.add("post");

    const tituloPost = document.createElement("h3");
    tituloPost.textContent = titulo;

    const dataPost = document.createElement("p");
    dataPost.classList.add("data");
    dataPost.textContent = "Publicado em " +
        new Date().toLocaleDateString("pt-BR");

    const textoPost = document.createElement("p");
    textoPost.textContent = texto;

    const categoriaPost = document.createElement("span");
    categoriaPost.classList.add("categoria");
    categoriaPost.textContent = categoria;

    novoPost.appendChild(tituloPost);
    novoPost.appendChild(dataPost);
    novoPost.appendChild(textoPost);
    novoPost.appendChild(categoriaPost);

    listaPosts.prepend(novoPost);

    formulario.reset();

    mensagem.textContent = "Publicação criada com sucesso!";

});
