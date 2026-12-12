
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        botaoTema.textContent = "☀️ Mudar tema";
    } else {
        botaoTema.textContent = "🌙 Mudar tema";
    }
});

function responder(resposta) {
    const resultado = document.getElementById("resultado");

    if (resposta === "CSS") {
        resultado.textContent = "Parabéns! Resposta correta! 🎉";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "Resposta incorreta. Tente novamente!";
        resultado.style.color = "red";
    }
}
