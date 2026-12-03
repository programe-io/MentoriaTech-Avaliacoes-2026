
function curtir(botao) {
    let contador = botao.querySelector("span");

    contador.textContent =
        Number(contador.textContent) + 1;
}

function publicar() {
    let nome = document.getElementById("nome").value;
    let texto = document.getElementById("texto").value;

    if (nome.trim() === "" || texto.trim() === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    let feed = document.getElementById("feed");

    let post = document.createElement("article");
    post.className = "post";

    let titulo = document.createElement("h3");
    titulo.textContent = nome;

    let mensagem = document.createElement("p");
    mensagem.textContent = texto;

    let botao = document.createElement("button");
    botao.innerHTML = '❤️ Curtir <span>0</span>';
    botao.onclick = function() {
        curtir(botao);
    };

    post.appendChild(titulo);
    post.appendChild(mensagem);
    post.appendChild(botao);

    feed.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
}
