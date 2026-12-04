
function lerMais(botao) {

    // Localiza o texto adicional do post
    const post = botao.parentElement;
    const texto = post.querySelector(".extra");

    // Mostra ou esconde o texto
    if (texto.hidden) {
        texto.hidden = false;
        botao.textContent = "Leia menos";
    } else {
        texto.hidden = true;
        botao.textContent = "Leia mais";
    }

}
