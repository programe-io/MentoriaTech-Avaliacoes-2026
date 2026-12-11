function publicar() {

    let nome = document.getElementById("nome").value;
    let texto = document.getElementById("texto").value;

    if (nome.trim() === "" || texto.trim() === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    let publicacoes = document.getElementById("publicacoes");

    let novoPost = document.createElement("article");

    novoPost.className = "post";

    let titulo = document.createElement("h3");
    titulo.textContent = nome;

    let conteudo = document.createElement("p");
    conteudo.textContent = texto;

    let botao = document.createElement("button");
    botao.textContent = "❤️ Curtir ";

    let contador = document.createElement("span");
    contador.textContent = "0";

    botao.appendChild(contador);

    botao.onclick = function() {
        curtir(botao);
    };

    novoPost.appendChild(titulo);
    novoPost.appendChild(conteudo);
    novoPost.appendChild(botao);

    publicacoes.prepend(novoPost);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
}

function curtir(botao) {

    let contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    contador.textContent = curtidas + 1;

}