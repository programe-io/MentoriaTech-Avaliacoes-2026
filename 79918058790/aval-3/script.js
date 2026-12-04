
// FUNÇÃO LEIA MAIS
function lerMais(botao) {

    const post = botao.parentElement;

    const texto = post.querySelector(".extra");

    if (texto.hidden) {

        texto.hidden = false;

        botao.textContent = "Leia menos";

    } else {

        texto.hidden = true;

        botao.textContent = "Leia mais";

    }

}
