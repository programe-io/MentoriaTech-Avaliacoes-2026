
const botoes = document.querySelectorAll(".curtir");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        botao.classList.toggle("curtido");

        if (botao.classList.contains("curtido")) {
            botao.innerHTML = '<i class="bx bxs-heart"></i>';
            botao.style.color = "red";
        } else {
            botao.innerHTML = '<i class="bx bx-heart"></i>';
            botao.style.color = "black";
        }
    });
});
