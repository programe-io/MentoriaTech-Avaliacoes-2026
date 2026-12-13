function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (nome === "" || texto === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const postagem = document.createElement("article");

    postagem.className =
        "bg-white rounded-xl shadow-md p-5";

    const usuario = document.createElement("h3");
    usuario.className = "font-bold mb-4";
    usuario.textContent = "👤 " + nome;

    const mensagem = document.createElement("p");
    mensagem.className = "my-4";
    mensagem.textContent = texto;

    const botao = document.createElement("button");
    botao.className = "text-pink-600 font-bold";
    botao.innerHTML = "❤️ Curtir <span>0</span>";

    botao.onclick = function() {
        curtir(botao);
    };

    postagem.appendChild(usuario);
    postagem.appendChild(mensagem);
    postagem.appendChild(botao);

    document.getElementById("feed")
        .prepend(postagem);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";

    alert("Publicação realizada com sucesso!");
}

function curtir(botao) {
    const contador = botao.querySelector("span");

    let numero = Number(contador.textContent);

    numero++;

    contador.textContent = numero;
}

function tema() {
    document.body.classList.toggle("dark-mode");
}