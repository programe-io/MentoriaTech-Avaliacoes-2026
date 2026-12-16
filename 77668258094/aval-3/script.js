
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let total = Number(likes.dataset.total || 0);

    if (botao.dataset.curtido === "true") {
        total--;
        botao.dataset.curtido = "false";
        botao.innerHTML = "🤍";
    } else {
        total++;
        botao.dataset.curtido = "true";
        botao.innerHTML = "❤️";
    }

    likes.dataset.total = total;
    likes.textContent = total + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const campo = post.querySelector("input");

    campo.focus();
}
