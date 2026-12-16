
function curtir(botao) {
    const post = botao.closest(".post");
    const curtidas = post.querySelector(".curtidas");

    let quantidade = Number(curtidas.dataset.total || 0);

    if (botao.dataset.curtido === "true") {
        quantidade--;
        botao.dataset.curtido = "false";
        botao.innerHTML = "❤️ Curtir";
    } else {
        quantidade++;
        botao.dataset.curtido = "true";
        botao.innerHTML = "💖 Curtido";
    }

    curtidas.dataset.total = quantidade;
    curtidas.textContent = quantidade + " curtidas";
}
