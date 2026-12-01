
// Adiciona interação aos botões de Curtir de cada notícia.
const botoesCurtir = document.querySelectorAll(".like-btn");

botoesCurtir.forEach((botao) => {
    botao.addEventListener("click", () => {
        const contador = botao.querySelector("span");
        let curtidas = Number(contador.textContent);

        if (botao.classList.contains("curtido")) {
            curtidas--;
            botao.classList.remove("curtido");
            botao.firstChild.textContent = "Curtir ";
        } else {
            curtidas++;
            botao.classList.add("curtido");
            botao.firstChild.textContent = "Curtido ";
        }

        contador.textContent = curtidas;
    });
});
