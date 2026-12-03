
const botoes = document.querySelectorAll(".curtir");

botoes.forEach(function(botao) {
    let curtido = false;
    let quantidade = 0;

    botao.addEventListener("click", function() {
        if (curtido === false) {
            curtido = true;
            quantidade++;
            botao.textContent = "Curtido ❤️ " + quantidade;
            botao.style.backgroundColor = "green";
        } else {
            curtido = false;
            quantidade--;
            botao.textContent = "Curtir ❤️";
            botao.style.backgroundColor = "#2563eb";
        }
    });
});
