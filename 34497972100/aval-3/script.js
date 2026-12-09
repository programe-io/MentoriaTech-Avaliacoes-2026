
function calcularIMC() {

    let nome = document.getElementById("nome").value;
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    if (nome.trim() === "" || peso <= 0 || altura <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Faixa de referência adulta";
    } else if (imc < 30) {
        classificacao = "Acima da faixa de referência adulta";
    } else {
        classificacao = "IMC elevado";
    }

    document.getElementById("resultado").innerHTML = `
        <h3>Resultado</h3>
        Nome: ${nome}<br>
        Peso: ${peso} kg<br>
        Altura: ${altura} m<br>
        IMC: ${imc.toFixed(2)}<br>
        Informação: ${classificacao}
    `;
}
