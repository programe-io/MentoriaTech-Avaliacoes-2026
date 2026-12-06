function verificarResposta(resposta) {
    const resultado = document.getElementById("resultado");

    if (resposta === "Decomposição") {
        resultado.textContent = "Parabéns! Você acertou!";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "Tente novamente! Você consegue!";
        resultado.style.color = "red";
    }
}