
function publicar() {

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    if (nome === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let postagens = document.getElementById("postagens");

    let novoPost = document.createElement("article");

    novoPost.className = "post";

    novoPost.innerHTML = `
        <div class="usuario">
            <img src="https://i.pravatar.cc/100?img=12">
            <strong>${nome}</strong>
        </div>

        <p>${mensagem}</p>

        <div class="acoes">
            <button onclick="curtir(this)">❤️ Curtir</button>
            <span>0 curtidas</span>
        </div>
    `;

    postagens.prepend(novoPost);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";

}

function curtir(botao) {

    let contador = botao.nextElementSibling;

    let quantidade = parseInt(contador.innerText);

    if (botao.dataset.curtido === "sim") {
        quantidade--;
        botao.dataset.curtido = "nao";
        botao.innerText = "❤️ Curtir";
    } else {
        quantidade++;
        botao.dataset.curtido = "sim";
        botao.innerText = "💙 Curtido";
    }

    contador.innerText = quantidade + " curtidas";

}
