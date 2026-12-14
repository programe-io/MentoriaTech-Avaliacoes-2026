
function curtir(botao) {
    const post = botao.closest(".post");
    const curtidas = post.querySelector(".curtidas");

    let numero = parseInt(
        curtidas.textContent.replace(/\D/g, "")
    );

    if (botao.textContent === "🤍") {
        botao.textContent = "❤️";
        numero++;
    } else {
        botao.textContent = "🤍";
        numero--;
    }

    curtidas.textContent =
        numero.toLocaleString("pt-BR") + " curtidas";
}

function comentar(input) {
    const texto = input.value.trim();

    if (!texto) return;

    const comentarios = input.closest(".post")
        .querySelector(".comentarios");

    const novo = document.createElement("p");
    novo.textContent = "💗 Você: " + texto;

    comentarios.appendChild(novo);
    input.value = "";
}

function focarComentario(botao) {
    botao.closest(".post")
        .querySelector(".comentario").focus();
}

function salvar(botao) {
    if (botao.textContent === "🔖") {
        botao.textContent = "📌";
        alert("Publicação salva!");
    } else {
        botao.textContent = "🔖";
        alert("Publicação removida dos salvos!");
    }
}

function pesquisarPosts() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        const texto = post.textContent.toLowerCase();
        post.style.display =
            texto.includes(pesquisa) ? "block" : "none";
    });
}

function criarPost() {
    const url = prompt("Cole o endereço da foto:");

    if (!url) return;

    try {
        const endereco = new URL(url);

        if (!["https:", "http:"].includes(endereco.protocol)) {
            alert("Endereço de imagem inválido!");
            return;
        }

        const post = document.createElement("article");
        post.className = "post";

        const usuario = document.createElement("div");
        usuario.className = "usuario";
        usuario.textContent = "🌸 Você";

        const foto = document.createElement("img");
        foto.className = "foto";
        foto.src = endereco.href;
        foto.alt = "Nova publicação";

        foto.onerror = () => {
            post.remove();
            alert("Não foi possível carregar a imagem.");
        };

        const acoes = document.createElement("div");
        acoes.className = "botoes";

        const curtirBtn = document.createElement("button");
        curtirBtn.textContent = "🤍";
        curtirBtn.onclick = () => curtir(curtirBtn);

        acoes.appendChild(curtirBtn);

        const curtidas = document.createElement("p");
        curtidas.className = "curtidas";
        curtidas.textContent = "0 curtidas";

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const campo = document.createElement("input");
        campo.className = "comentario";
        campo.placeholder = "Adicione um comentário...";
        campo.onkeydown = event => {
            if (event.key === "Enter") comentar(campo);
        };

        post.append(usuario, foto, acoes, curtidas,
                    comentarios, campo);

        document.getElementById("feed").prepend(post);

    } catch {
        alert("Digite um endereço válido!");
    }
}
