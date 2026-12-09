
function calcularIMC() {

    // Pegando os valores digitados
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    const resultado = document.getElementById("resultado");

    // Verificando se os campos estão preenchidos
    if (peso <= 0 || altura <= 0 || !peso || !altura) {
        resultado.innerHTML = "⚠️ Preencha todos os campos corretamente!";
        resultado.style.color = "#dc2626";
        return;
    }

    // Calculando o IMC
    const imc = peso / (altura * altura);

    // Mostrando o resultado
    resultado.innerHTML = `
        <div class="resultado-animado">
            <h3>✨ Resultado do cálculo</h3>
            <p>Seu IMC calculado é:</p>
            <h2>${imc.toFixed(2)}</h2>
            <p>O cálculo foi realizado com sucesso! 💜</p>
        </div>
    `;

    resultado.style.color = "#7e22ce";

    // Animação
    resultado.style.animation = "none";
    resultado.offsetHeight;
    resultado.style.animation = "aparecer 0.6s ease";
}

// Função para limpar os campos
function limparCampos() {

    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";

    document.getElementById("resultado").innerHTML =
        "💜 Digite seus dados para começar!";

}
