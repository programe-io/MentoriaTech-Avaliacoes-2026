
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Receber os dados
    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "" || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.style.display = "block";
        resultado.innerHTML = "Preencha todos os campos corretamente!";
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Definir classificação
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Exibir resultado final
    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado do IMC</h3>
        <p>Paciente: ${nome.replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        })[c])}</p>
        <p>Peso: ${peso} kg</p>
        <p>Altura: ${altura} m</p>
        <h2>Seu IMC é: ${imc.toFixed(2)}</h2>
        <p>Classificação: <strong>${classificacao}</strong></p>
    `;
});
