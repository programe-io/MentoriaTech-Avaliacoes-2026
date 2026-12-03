
// FUNÇÃO DE CURTIR
function curtir(botao) {

    const icone = botao.querySelector("i");

    icone.classList.toggle("bx-heart");
    icone.classList.toggle("bxs-heart");

    if (icone.classList.contains("bxs-heart")) {
        icone.style.color = "red";
    } else {
        icone.style.color = "black";
    }
}

// FUNÇÃO DE SEGUIR
function seguir(botao) {

    if (botao.innerText === "Seguir") {
        botao.innerText = "Seguindo";
        botao.style.color = "gray";
    } else {
        botao.innerText = "Seguir";
        botao.style.color = "blue";
    }
}

// FUNÇÃO DE COMENTÁRIO
function comentar() {

    const comentario = prompt("Digite seu comentário:");

    if (comentario) {
        alert("Comentário enviado: " + comentario);
    }

}

// FUNÇÃO DE COMPARTILHAR
function compartilhar() {

    alert("Publicação compartilhada!");

}

// FUNÇÃO DE SALVAR
function salvar(botao) {

    botao.classList.toggle("bxs-bookmark");
    botao.classList.toggle("bx-bookmark");

}
