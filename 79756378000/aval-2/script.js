
const nome = document.getElementById("nome");
const mensagem = document.getElementById("mensagem");
const listaPosts = document.getElementById("listaPosts");
const publicar = document.getElementById("publicar");

let posts = [];

function mostrarPosts() {
    listaPosts.innerHTML = "";

    posts.forEach((post, index) => {
        const elemento = document.createElement("div");
        elemento.classList.add("post");

        const titulo = document.createElement("h3");
        titulo.textContent = "👤 " + post.nome;

        const data = document.createElement("div");
        data.classList.add("data");
        data.textContent = post.data;

        const texto = document.createElement("p");
        texto.textContent = post.mensagem;

        const curtir = document.createElement("button");
        curtir.textContent = `❤️ Curtir ${post.curtidas}`;

        curtir.addEventListener("click", () => {
            post.curtidas++;
            mostrarPosts();
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.classList.add("excluir");

        excluir.addEventListener("click", () => {
            posts.splice(index, 1);
            mostrarPosts();
        });

        const areaComentarios = document.createElement("div");
        areaComentarios.classList.add("comentarios");

        const inputComentario = document.createElement("input");
        inputComentario.placeholder = "Escreva um comentário...";

        const botaoComentario = document.createElement("button");
        botaoComentario.textContent = "Comentar";

        botaoComentario.addEventListener("click", () => {
            const comentario = inputComentario.value.trim();

            if (comentario === "") {
                alert("Digite um comentário!");
                return;
            }

            post.comentarios.push(comentario);
            mostrarPosts();
        });

        areaComentarios.append(inputComentario, botaoComentario);

        post.comentarios.forEach(comentario => {
            const div = document.createElement("div");
            div.classList.add("comentario");
            div.textContent = "💬 " + comentario;
            areaComentarios.appendChild(div);
        });

        elemento.append(
            titulo, data, texto,
            curtir, excluir, areaComentarios
        );

        listaPosts.appendChild(elemento);
    });
}

publicar.addEventListener("click", () => {
    if (nome.value.trim() === "" ||
        mensagem.value.trim() === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const agora = new Date();

    posts.unshift({
        nome: nome.value.trim(),
        mensagem: mensagem.value.trim(),
        data: agora.toLocaleString("pt-BR"),
        curtidas: 0,
        comentarios: []
    });

    nome.value = "";
    mensagem.value = "";

    mostrarPosts();
});
