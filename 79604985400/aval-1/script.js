
document.addEventListener("DOMContentLoaded", function() {

    const jogos = document.querySelectorAll("article");

    jogos.forEach(function(jogo) {
        jogo.addEventListener("click", function() {
            jogo.classList.toggle("selecionado");
        });
    });

});
