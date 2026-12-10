
// MENU RESPONSIVO

const menuToggle = document.getElementById("menuToggle");
const navegacao = document.getElementById("navegacao");

menuToggle.addEventListener("click", () => {

    const estaAberto = navegacao.classList.toggle("aberto");

    menuToggle.setAttribute("aria-expanded", estaAberto);

});

// FECHAR MENU AO CLICAR

document.querySelectorAll(".navegacao a").forEach((link) => {

    link.addEventListener("click", () => {

        navegacao.classList.remove("aberto");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// MENSAGENS DOS CARTÕES

const mensagem = document.getElementById("mensagem");

document.querySelectorAll(".botao-cartao").forEach((botao) => {

    botao.addEventListener("click", () => {

        mensagem.textContent = botao.dataset.mensagem;

    });

});
