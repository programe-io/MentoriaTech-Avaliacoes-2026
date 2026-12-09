
function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();

    let peso = Number(document.getElementById("peso").value);

    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    if (
        nome === "" ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "" ||
        peso <= 0 ||
        altura <= 0 ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura)
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Cálculo do IMC
    let imc = peso / (altura * altura);

    // Exibir resultado
    resultado.style.display = "block";

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p><strong>Nome:</strong> ${nome}</p>

        <p><strong>Peso:</strong> ${peso} kg</p>

        <p><strong>Altura:</strong> ${altura} m</p>

        <h2>IMC: ${imc.toFixed(2)}</h2>

        <p>
            O IMC é um indicador calculado pela relação
            entre peso e altura.
        </p>

        <p>
            Sua interpretação depende da idade e de outros
            fatores. Em crianças e adolescentes, utiliza-se
            uma avaliação específica por idade e sexo.
        </p>
    `;
}
