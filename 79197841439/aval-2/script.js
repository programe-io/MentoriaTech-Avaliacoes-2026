
function curtir(botao) {
    const post = botao.closest(".post");
    const numero = post.querySelector(".curtidas span");

    let total = Number(numero.textContent);

    if (botao.dataset.curtido === "sim") {
        total--;
        botao.dataset.curtido = "nao";
        botao.textContent = "❤️ Curtir";
    } else {
        total++;
        botao.dataset.curtido = "sim";
        botao.textContent = "💖 Curtido!";
    }

    numero.textContent = total;
}

function comentar(botao) {
    const post = botao.closest(".post");
    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        post.querySelector(".comentarios").textContent =
            "💬 Você: " + texto;
    }
}
