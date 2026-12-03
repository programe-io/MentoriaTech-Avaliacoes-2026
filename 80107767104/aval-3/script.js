
function curtir(botao) {

    if (botao.dataset.curtido === "true") {
        botao.innerHTML = "❤️ Curtir";
        botao.dataset.curtido = "false";
    } else {
        botao.innerHTML = "💖 Curtido";
        botao.dataset.curtido = "true";
    }

}

function comentar() {

    let comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário enviado!");
    }

