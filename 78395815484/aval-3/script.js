

function publicar() {

    const texto = document.getElementById("texto").value;

    if (texto.trim() === "") {

        alert("Digite alguma publicação!");

        return;

    }

    const feed = document.getElementById("feed");

    const postagem = document.createElement("div");

    postagem.className = "postagem";

    const usuario = document.createElement("h3");

    usuario.textContent = "@meuinstagram";

    const mensagem = document.createElement("p");

    mensagem.textContent = texto;

    const curtir = document.createElement("button");

    curtir.className = "curtir";

    curtir.textContent = "❤️ Curtir (0)";

    let curtidas = 0;

    let curtiu = false;

    curtir.onclick = function() {

        curtiu = !curtiu;

        if (curtiu) {

            curtidas++;

        } else {

            curtidas--;

        }

        curtir.textContent =

            "❤️ Curtir (" + curtidas + ")";

    };

    postagem.appendChild(usuario);

    postagem.appendChild(mensagem);

    postagem.appendChild(curtir);

    feed.prepend(postagem);

    document.getElementById("texto").value = "";

}