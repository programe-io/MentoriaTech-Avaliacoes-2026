
// FUNÇÃO PARA CURTIR UMA PUBLICAÇÃO
function curtir(botao) {

    const postagem = botao.closest(".post");
    const contador = postagem.querySelector(".curtidas");

    let quantidade = Number(contador.textContent);

    if (botao.textContent === "♡") {

        quantidade++;

        botao.textContent = "❤️";
        botao.style.color = "red";

    } else {

        quantidade--;

        botao.textContent = "♡";
        botao.style.color = "black";

    }

    contador.textContent = quantidade;
}


// FUNÇÃO PARA COMENTAR
function comentar() {

    const mensagem = prompt("Digite seu comentário:");

    if (mensagem !== null && mensagem.trim() !== "") {

        alert("Comentário publicado: " + mensagem);

    }

}
