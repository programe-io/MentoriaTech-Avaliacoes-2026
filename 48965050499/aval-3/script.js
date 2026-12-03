
function curtir(botao) {
    let numero = botao.querySelector("span");
    let total = Number(numero.textContent);

    if (botao.classList.contains("curtido")) {
        total--;
        botao.classList.remove("curtido");
    } else {
        total++;
        botao.classList.add("curtido");
    }

    numero.textContent = total;
}

function comentar(botao) {
    let post = botao.closest(".post");
    let area = post.querySelector(".area-comentario");

    area.style.display =
        area.style.display === "block" ? "none" : "block";
}

function enviarComentario(botao) {
    let area = botao.closest(".area-comentario");
    let input = area.querySelector("input");
    let lista = area.querySelector(".comentarios");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    let comentario = document.createElement("p");
    comentario.textContent = "Você: " + input.value;

    lista.appendChild(comentario);
    input.value = "";
}

function adicionarPost() {
    let mensagem = document.getElementById("mensagem");
    let foto = document.getElementById("foto");
    let publicacoes = document.getElementById("publicacoes");

    if (mensagem.value.trim() === "") {
        alert("Escreva alguma coisa!");
        return;
    }

    let imagemHTML = "";

    if (foto.value.trim() !== "") {
        try {
            let url = new URL(foto.value);

            if (!["https:", "http:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

            imagemHTML = `
                <img class="foto-post"
                src="${url.href}"
                alt="Imagem da publicação">
            `;
        } catch {
            alert("Digite um link de imagem válido!");
            return;
        }
    }

    let post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-topo">
            <img src="https://i.pravatar.cc/100?img=47" alt="Perfil">
            <div>
                <strong>Meu Perfil</strong>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p></p>

        ${imagemHTML}

        <div class="interacoes">
            <button onclick="curtir(this)">♡ Curtir <span>0</span></button>
            <button onclick="comentar(this)">💬 Comentários</button>
        </div>

        <div class="area-comentario">
            <input type="text" placeholder="Escreva seu comentário...">
            <button onclick="enviarComentario(this)">Enviar</button>
            <div class="comentarios"></div>
        </div>
    `;

    post.querySelector(".post-topo + p").textContent = mensagem.value;

    publicacoes.prepend(post);

    mensagem.value = "";
    foto.value = "";
}
