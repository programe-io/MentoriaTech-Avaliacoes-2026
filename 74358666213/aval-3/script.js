
document.getElementById("formIMC").addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber informações do paciente
    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    // Validar informações
    if (nome === "" || peso <= 0 || altura <= 0) {

        alert("Preencha todos os campos corretamente!");

        return;

    }

    // Calcular IMC
    let imc = peso / (altura * altura);

    // Exibir resultado
    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

        <p>O IMC é calculado dividindo o peso
        pelo quadrado da altura.</p>

        <p>Para interpretar o resultado de crianças
        e adolescentes, é necessário considerar
        a idade e o sexo nas curvas de crescimento.</p>
    `;

});
