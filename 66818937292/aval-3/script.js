
// Mensagem de boas-vindas
console.log("Bem-vindo ao Futebol Mania! ⚽");

// Efeito nos jogos
const jogos = document.querySelectorAll(".jogo");

jogos.forEach(jogo => {
    jogo.addEventListener("click", () => {
        alert("Você selecionou este confronto!");
    });
});

// Animação simples ao passar o mouse nos times
const times = document.querySelectorAll(".times div");

times.forEach(time => {
    time.addEventListener("click", () => {
        alert("Você escolheu: " + time.textContent);
    });
});
