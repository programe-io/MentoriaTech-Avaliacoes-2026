
const botao = document.getElementById("botao");

const texto = document.getElementById("texto");

let expandido = false;

botao.addEventListener("click", function() {

    if (expandido === false) {

        texto.textContent =
        "Cada dia é uma oportunidade de aprender alguma coisa nova. " +
        "Gosto de esportes, tecnologia e jogos. " +
        "Quero continuar desenvolvendo minhas habilidades, " +
        "superando desafios e construindo meu futuro.";

        botao.textContent = "Ler menos";

        expandido = true;

    } else {

        texto.textContent =
        "Cada dia é uma oportunidade de aprender alguma coisa nova.";

        botao.textContent = "Ler mais";

        expandido = false;
    }

});
