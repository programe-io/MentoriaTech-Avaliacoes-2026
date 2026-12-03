
function curtir(botao) {
    if (botao.textContent.includes("Curtir")) {
        botao.textContent = "❤️ Curtido!";
    } else {
        botao.textContent = "❤️ Curtir";
    }
}
