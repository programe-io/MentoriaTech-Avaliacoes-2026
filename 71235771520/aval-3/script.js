
function calcularIMC() {

    let nome = document.getElementById("nome").value;
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    if (nome.trim() === "" || !Number.isFinite(peso) ||
        !Number.isFinite(altura) || peso <= 0 || altura <= 0) {

        resultado.innerHTML = "Preencha todos os campos corretamente!";
        return;
    }

    let imc = peso / (altura * altura);

    resultado.innerHTML = `
        <h3>Resultado do Paciente</h3>
        Nome: ${nome}<br>
        Peso: ${peso} kg<br>
        Altura: ${altura} m<br>
        <strong>IMC: ${imc.toFixed(2)}</strong>
    `;
}
