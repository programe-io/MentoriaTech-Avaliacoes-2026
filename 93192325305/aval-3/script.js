
const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    mensagem.textContent = "🎉 Parabéns! Nunca pare de aprender. O conhecimento transforma o futuro!";

    botao.textContent = "Mensagem recebida!";

    botao.style.backgroundColor = "#16a34a";

});

console.log("Escola do Futuro carregada com sucesso!");
