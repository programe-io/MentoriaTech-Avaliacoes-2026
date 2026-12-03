
function curtir(botao) {
    let contador = botao.querySelector("span");
    let quantidade = Number(contador.textContent);

    if (botao.classList.contains("curtido")) {
        quantidade--;
        botao.classList.remove("curtido");
    } else {
        quantidade++;
        botao.classList.add("curtido");
    }

    contador.textContent = quantidade;
}

function mostrarComentario(botao) {
    let post = botao.closest(".post");
    let comentarios = post.querySelector(".comentarios");

    comentarios.style.display =
        comentarios.style.display === "block" ? "none" : "block";
}

function comentar(botao) {
    let area = botao.closest(".comentarios");
    let input = area.querySelector("input");
    let lista = area.querySelector(".lista-comentarios");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    let novoComentario = document.createElement("p");
    novoComentario.textContent = "Você: " + input.value;

    lista.appendChild(novoComentario);
    input.value = "";
}

function publicarPost() {
    let texto = document.getElementById("textoPost");
    let imagem = document.getElementById("imagemPost");
    let feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    let post = document.createElement("article");
    post.className = "post";

    let conteudoImagem = "";

    if (imagem.value.trim() !== "") {
        try {
            let url = new URL(imagem.value);

            if (url.protocol === "https:" || url.protocol === "http:") {
                conteudoImagem = `
                    <img class="imagem-post"
                    src="${url.href}"
                    alt="Imagem da publicação">
                `;
            }
        } catch {
            alert("Digite uma URL de imagem válida!");
            return;
        }
    }

    post.innerHTML = `
        <div class="usuario">
            <img src="https://i.pravatar.cc/100?img=47" alt="Perfil">
            <div>
                <strong>Maria Eduarda</strong>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p></p>

        ${conteudoImagem}

        <div class="botoes">
            <button onclick="curtir(this)">❤️ Curtir <span>0</span></button>
            <button onclick="mostrarComentario(this)">💬 Comentar</button>
        </div>

        <div class="comentarios">
            <input type="text" placeholder="Escreva um comentário...">
            <button onclick="comentar(this)">Enviar</button>
            <div class="lista-comentarios"></div>
        </div>
    `;

    post.querySelector("p").textContent = texto.value;

    feed.prepend(post);

    texto.value = "";
    imagem.value = "";
}
