
// FUNÇÃO DO BOTÃO PUBLICAR
function publicar() {

    alert("Sua publicação foi realizada com sucesso!");

}


// FUNÇÃO DO BOTÃO CURTIR
function curtir(botao) {

    if (botao.innerText === "Curtir") {

        botao.innerText = "Curtido!";
        botao.style.backgroundColor = "#28a745";

    } else {

        botao.innerText = "Curtir";
        botao.style.backgroundColor = "#1877f2";

    }

}


// FUNÇÃO DO BOTÃO COMENTAR
function comentar() {

    let comentario = prompt("Digite seu comentário:");

    if (comentario !== null && comentario.trim() !== "") {

        alert("Comentário enviado: " + comentario);

    } else if (comentario !== null) {

        alert("Digite um comentário antes de enviar!");

    }

}
