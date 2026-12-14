
const nome = document.querySelector("#nome");
const peso = document.querySelector("#peso");
const altura = document.querySelector("#altura");

const resultado = document.querySelector("#resultado");


// Função para calcular o IMC

function calcularIMC() {

    const nomePaciente = nome.value.trim();
    const pesoPaciente = Number(peso.value);
    const alturaPaciente = Number(altura.value);

    // Validação dos campos

    if (
        nomePaciente === "" ||
        peso.value === "" ||
        altura.value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    if (pesoPaciente <= 0 || alturaPaciente <= 0) {
        alert("Informe um peso e uma altura válidos!");
        return;
    }

    // Cálculo do IMC

    const imc = pesoPaciente / (alturaPaciente * alturaPaciente);

    // Classificação do IMC

    let classificacao = "";
    let classeCSS = "";

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";
        classeCSS = "atencao";

    } else if (imc < 25) {

        classificacao = "Peso normal";
        classeCSS = "normal";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";
        classeCSS = "atencao";

    } else if (imc < 35) {

        classificacao = "Obesidade grau I";
        classeCSS = "alerta";

    } else if (imc < 40) {

        classificacao = "Obesidade grau II";
        classeCSS = "alerta";

    } else {

        classificacao = "Obesidade grau III";
        classeCSS = "alerta";

    }

    // Exibição do resultado

    resultado.innerHTML = `
        <h2>Resultado do Paciente</h2>

        <p>
            <strong>Nome:</strong> ${nomePaciente}
        </p>

        <p>
            <strong>Peso:</strong> ${pesoPaciente} kg
        </p>

        <p>
            <strong>Altura:</strong> ${alturaPaciente} m
        </p>

        <p>
            <strong>IMC:</strong> ${imc.toFixed(2)}
        </p>

        <p class="classificacao ${classeCSS}">
            ${classificacao}
        </p>
    `;

}


// Evento do botão

document.querySelector("#btnCalcular")
    .addEventListener("click", calcularIMC);
