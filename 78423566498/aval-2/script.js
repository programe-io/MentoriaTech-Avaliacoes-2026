
function adicionarPost() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || mensagem === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const lista = document.getElementById("lista-posts");

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    const botao = document.createElement("button");
    botao.innerHTML = '❤️ Curtir <span>0</span>';
    botao.onclick = function() {
        curtir(botao);
    };

    post.appendChild(titulo);
    post.appendChild(texto);
    post.appendChild(botao);

    lista.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
}

function curtir(botao) {
    const contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    curtidas++;

    contador.textContent = curtidas;
}
