
const botao = document.getElementById("verificar");
const resposta = document.getElementById("resposta");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", function() {

    if (resposta.value === "") {
        resultado.textContent = "Por favor, selecione uma resposta!";
        resultado.style.color = "#92400e";
        return;
    }

    if (resposta.value === "a") {
        resultado.textContent = "Parabéns! Você acertou! 🎉";
        resultado.style.color = "#166534";
    } else {
        resultado.textContent = "Não foi dessa vez! Tente novamente.";
        resultado.style.color = "#b91c1c";
    }

});
