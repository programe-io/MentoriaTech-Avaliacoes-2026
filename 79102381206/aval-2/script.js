
function adicionarPost() {

    const autor = document.getElementById("autor").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const texto = document.getElementById("texto").value.trim();

    if (autor === "" || titulo === "" || texto === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const feed = document.getElementById("feed");

    const novoPost = document.createElement("article");
    novoPost.className = "post";

    const data = new Date().toLocaleDateString("pt-BR");

    const tituloPost = document.createElement("h3");
    tituloPost.textContent = titulo;

    const informacoes = document.createElement("span");
    informacoes.textContent = `Por ${autor} • ${data}`;

    const conteudoPost = document.createElement("p");
    conteudoPost.textContent = texto;

    const botao = document.createElement("button");
    botao.innerHTML = '❤️ Curtir <span>0</span>';
    botao.onclick = function () {
        curtir(this);
    };

    novoPost.appendChild(tituloPost);
    novoPost.appendChild(informacoes);
    novoPost.appendChild(conteudoPost);
    novoPost.appendChild(botao);

    feed.prepend(novoPost);

    document.getElementById("autor").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("texto").value = "";

    alert("Publicação adicionada com sucesso!");
}

function curtir(botao) {

    const contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    quantidade++;

    contador.textContent = quantidade;
}
