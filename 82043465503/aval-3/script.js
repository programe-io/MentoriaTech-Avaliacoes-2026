
function publicarPost() {
    const texto = document.getElementById("textoPost").value.trim();
    const imagem = document.getElementById("imagemPost").value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <div class="usuario">
            <div class="avatar">M</div>
            Maria Eduarda
        </div>

        <p></p>

        ${imagem ? '<img class="fotoPost" alt="Imagem da publicação">' : ''}

        <div class="acoes">
            <button onclick="curtir(this)">❤️ Curtir</button>
            <span>0 curtidas</span>
        </div>

        <div class="comentarios">
            <input type="text" placeholder="Escreva um comentário...">
            <button onclick="comentar(this)">Enviar</button>
            <div class="listaComentarios"></div>
        </div>
    `;

    post.querySelector("p").textContent = texto;

    if (imagem) {
        const foto = post.querySelector(".fotoPost");
        foto.src = imagem;
        foto.onerror = () => foto.remove();
    }

    document.getElementById("feed").prepend(post);

    document.getElementById("textoPost").value = "";
    document.getElementById("imagemPost").value = "";
}

function curtir(botao) {
    const contador = botao.nextElementSibling;
    let curtidas = Number(contador.textContent.split(" ")[0]);

    if (botao.dataset.curtido === "sim") {
        curtidas--;
        botao.dataset.curtido = "nao";
        botao.textContent = "❤️ Curtir";
    } else {
        curtidas++;
        botao.dataset.curtido = "sim";
        botao.textContent = "💜 Curtido";
    }

    contador.textContent = curtidas + " curtidas";
}

function comentar(botao) {
    const area = botao.parentElement;
    const input = area.querySelector("input");
    const lista = area.querySelector(".listaComentarios");

    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("div");
    comentario.className = "comentario";
    comentario.textContent = "💬 Você: " + texto;

    lista.appendChild(comentario);
    input.value = "";
}
