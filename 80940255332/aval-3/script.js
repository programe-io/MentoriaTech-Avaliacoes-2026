const botao = document.getElementById("pedido");
const resposta = document.getElementById("resposta");

botao.addEventListener("click", function() {
    resposta.textContent =
            "Seu pedido foi recebido! Obrigado por escolher nossa cafeteria!";
            });