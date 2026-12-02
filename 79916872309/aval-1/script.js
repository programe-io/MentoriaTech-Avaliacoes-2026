
function curtir(botao) {
    let contador = botao.querySelector("span");

    let quantidade = Number(contador.textContent);

    quantidade++;

    contador.textContent = quantidade;
}
