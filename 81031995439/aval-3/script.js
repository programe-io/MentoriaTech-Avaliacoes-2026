
function curtir(botao) {
    let contador = botao.querySelector("span");
    let numero = Number(contador.textContent);

    numero++;

    contador.textContent = numero;
}

function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (nome === "" || texto === "") {
        alert("Digite seu nome e sua publicação!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = "⭐ " + nome;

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

    document.getElementById("feed").prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";

    alert("Sua publicação foi adicionada! 🚀");
}
