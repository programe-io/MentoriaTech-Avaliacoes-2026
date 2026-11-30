
function curtir(botao) {
    let contador = botao.querySelector("span");
    let numero = Number(contador.textContent);

    if (botao.classList.contains("liked")) {
        numero--;
        botao.classList.remove("liked");
    } else {
        numero++;
        botao.classList.add("liked");
    }

    contador.textContent = numero;
}

function comentar(botao) {
    let caixa = botao.previousElementSibling;
    let texto = caixa.value.trim();

    if (texto === "") return;

    let comentarios = botao.closest(".post")
        .querySelector(".comments");

    let novo = document.createElement("div");
    novo.className = "comment";

    let nome = document.createElement("strong");
    nome.textContent = "Você: ";

    novo.appendChild(nome);
    novo.appendChild(document.createTextNode(texto));

    comentarios.appendChild(novo);

    caixa.value = "";
}

function focarComentario(botao) {
    botao.closest(".post")
        .querySelector(".comment-box input")
        .focus();
}

function criarPost() {
    let campo = document.getElementById("newPost");
    let texto = campo.value.trim();

    if (texto === "") return;

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <div class="user">
            <div class="avatar">EU</div>
            <div>
                <strong>Você</strong>
                <small>Agora</small>
            </div>
        </div>

        <p></p>

        <div class="actions">
            <button onclick="curtir(this)">
                ❤️ Curtir (<span>0</span>)
            </button>
            <button onclick="focarComentario(this)">
                💬 Comentar
            </button>
        </div>

        <div class="comments"></div>

        <div class="comment-box">
            <input type="text" placeholder="Escreva um comentário...">
            <button onclick="comentar(this)">Enviar</button>
        </div>
    `;

    post.querySelector("p").textContent = texto;

    document.getElementById("feed").prepend(post);

    campo.value = "";
}
