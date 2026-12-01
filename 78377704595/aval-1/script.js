
function adicionarPost() {

    let titulo = document.getElementById("titulo").value;
    let conteudo = document.getElementById("conteudo").value;

    if (titulo.trim() === "" || conteudo.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let postagem = document.createElement("article");
    postagem.className = "post";

    let novoTitulo = document.createElement("h3");
    novoTitulo.textContent = "🌸 " + titulo;

    let novoConteudo = document.createElement("p");
    novoConteudo.textContent = conteudo;

    let data = document.createElement("small");
    data.textContent = "Publicado agora ✨";

    postagem.appendChild(novoTitulo);
    postagem.appendChild(novoConteudo);
    postagem.appendChild(data);

    document.getElementById("postagens").appendChild(postagem);

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    alert("Postagem publicada com sucesso! 💗");
}
