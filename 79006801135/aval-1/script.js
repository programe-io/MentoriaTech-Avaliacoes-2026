
function publicar() {
    const usuario = document.getElementById("usuario").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (usuario === "" || mensagem === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const publicacoes = document.getElementById("publicacoes");

    const post = document.createElement("div");
    post.className = "post";

    const nome = document.createElement("h3");
    nome.textContent = "👤 " + usuario;

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    const curtidas = document.createElement("button");
    let quantidade = 0;
    curtidas.textContent = "❤️ Curtir (0)";

    curtidas.onclick = function() {
        quantidade++;
        curtidas.textContent = "❤️ Curtir (" + quantidade + ")";
    };

    post.appendChild(nome);
    post.appendChild(texto);
    post.appendChild(curtidas);

    publicacoes.prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("mensagem").value = "";
}
