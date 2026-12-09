
function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    if (nome === "" || peso <= 0 || altura <= 0 ||
        document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "") {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    let imc = peso / (altura * altura);

    let classificacao = "";
    let cor = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        cor = "vermelho";
    }
    else if (imc < 25) {
        classificacao = "Peso normal";
        cor = "verde";
    }
    else if (imc < 30) {
        classificacao = "Sobrepeso";
        cor = "vermelho";
    }
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
        cor = "vermelho";
    }
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
        cor = "vermelho";
    }
    else {
        classificacao = "Obesidade grau III";
        cor = "vermelho";
    }

    resultado.style.display = "block";
    resultado.className = cor;

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>
        <p>Nome: ${nome.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <p>Peso: ${peso} kg</p>
        <p>Altura: ${altura} m</p>
        <p>IMC: ${imc.toFixed(2)}</p>
        <p>Classificação: ${classificacao}</p>
    `;
}
