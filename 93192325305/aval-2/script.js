const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {
    mensagem.textContent = "Parabéns! Você está explorando o mundo da tecnologia! 🚀";
    
    botao.textContent = "Obrigado por visitar!";
    
    botao.style.backgroundColor = "#16a34a";
});

console.log("Site de Tecnologia carregado com sucesso!");
