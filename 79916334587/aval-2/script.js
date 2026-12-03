
function curtir(botao) {
    if (botao.textContent.includes("Curtido")) {
        botao.textContent = "❤️ Curtir";
    } else {
        botao.textContent = "❤️ Curtido!";
    }
}