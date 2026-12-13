function publicar() {
    const nome = document.getElementById("nome").value;
    const texto = document.getElementById("texto").value;

    if (nome.trim() === "" || texto.trim() === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const mensagem = document.createElement("p");
    mensagem.textContent = texto;

    const botao = document.createElement("button");
    botao.innerHTML = '❤️ Curtir <span>0</span>';
    botao.onclick = function() {
        curtir(botao);
    };

    post.appendChild(titulo);
    post.appendChild(mensagem);
    post.appendChild(botao);

    document.getElementById("publicacoes")
        .prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
}

function curtir(botao) {
    const contador = botao.querySelector("span");
    contador.textContent = Number(contador.textContent) + 1;
}