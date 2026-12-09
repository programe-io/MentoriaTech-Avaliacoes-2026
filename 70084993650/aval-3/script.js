
function calcularIMC() {

    const nome = document.getElementById("nome").value.trim();
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    // Validar os campos
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0 ||
        altura >= 3
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    let classificacao = "";
    let orientacao = "";

    // Classificação
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        orientacao = "Procure orientação de um profissional de saúde.";

    } else if (imc < 25) {
        classificacao = "Peso normal";
        orientacao = "Seu IMC está dentro da faixa de referência.";

    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        orientacao = "Avalie seus hábitos alimentares e pratique atividades físicas.";

    } else if (imc < 35) {
        classificacao = "Obesidade Grau I";
        orientacao = "Recomenda-se acompanhamento profissional.";

    } else if (imc < 40) {
        classificacao = "Obesidade Grau II";
        orientacao = "Procure acompanhamento profissional.";

    } else {
        classificacao = "Obesidade Grau III";
        orientacao = "Procure acompanhamento especializado.";
    }

    // Exibir resultado
    const resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    // Criar elementos com segurança
    resultado.replaceChildren();

    const titulo = document.createElement("h3");
    titulo.textContent = "Resultado do Paciente";

    const dados = [
        `Nome: ${nome}`,
        `Peso: ${peso} kg`,
        `Altura: ${altura} m`,
        `IMC: ${imc.toFixed(2)}`,
        `Classificação: ${classificacao}`
    ];

    resultado.appendChild(titulo);

    dados.forEach(item => {
        const p = document.createElement("p");
        p.textContent = item;
        resultado.appendChild(p);
    });

    const orientacaoTitulo = document.createElement("h4");
    orientacaoTitulo.textContent = "Informações sobre o IMC";

    const texto = document.createElement("p");
    texto.textContent = orientacao;

    resultado.appendChild(orientacaoTitulo);
    resultado.appendChild(texto);
}
