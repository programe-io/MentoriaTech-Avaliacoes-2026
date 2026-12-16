

function publicar() {

    const nome = document.getElementById("nome").value;

    const mensagem = document.getElementById("mensagem").value;

    if (nome.trim() === "" || mensagem.trim() === "") {

        alert("Preencha todos os campos!");

        return;

    }

    const publicacoes = document.getElementById("publicacoes");

    const postagem = document.createElement("div");

    postagem.className = "postagem";

    const titulo = document.createElement("h3");

    titulo.textContent = nome;

    const texto = document.createElement("p");

    texto.textContent = mensagem;

    const curtir = document.createElement("button");

    curtir.textContent = "❤️ Curtir (0)";

    let curtidas = 0;

    curtir.onclick = function() {

        curtidas++;

        curtir.textContent = "❤️ Curtir (" + curtidas + ")";

    };

    postagem.appendChild(titulo);

    postagem.appendChild(texto);

    postagem.appendChild(curtir);

    publicacoes.prepend(postagem);

    document.getElementById("nome").value = "";

    document.getElementById("mensagem").value = "";

}