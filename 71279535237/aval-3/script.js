
// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", function() {

    // Selecionar os elementos do HTML
    const formulario = document.getElementById("formIMC");
    const resultado = document.getElementById("resultado");

    // Verificar se os elementos existem
    if (!formulario || !resultado) {
        console.error("Erro: formulário ou resultado não encontrado!");
        return;
    }

    // Evento para calcular o IMC
    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        // Receber os dados do paciente
        const nome = document.getElementById("nome").value.trim();

        const pesoTexto = document.getElementById("peso").value;

        const alturaTexto = document.getElementById("altura").value;

        const peso = Number(pesoTexto);

        const altura = Number(alturaTexto);

        // Validar nome
        if (nome.length < 2) {
            alert("Digite um nome válido!");
            return;
        }

        // Validar peso e altura
        if (
            pesoTexto === "" ||
            alturaTexto === "" ||
            !Number.isFinite(peso) ||
            !Number.isFinite(altura) ||
            peso <= 0 ||
            altura <= 0
        ) {
            alert("Informe um peso e uma altura válidos!");
            return;
        }

        // Calcular IMC
        const imc = peso / (altura * altura);

        // Classificar IMC
        let classificacao;

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
        }
        else if (imc < 25) {
            classificacao = "Peso normal";
        }
        else if (imc < 30) {
            classificacao = "Sobrepeso";
        }
        else if (imc < 35) {
            classificacao = "Obesidade grau I";
        }
        else if (imc < 40) {
            classificacao = "Obesidade grau II";
        }
        else {
            classificacao = "Obesidade grau III";
        }

        // Exibir resultado
        resultado.style.display = "block";

        // Criar elementos para mostrar as informações
        resultado.innerHTML = `
            <h2>Resultado do IMC</h2>

            <p><strong>Paciente:</strong> ${escaparHTML(nome)}</p>

            <p><strong>Peso:</strong> ${peso.toFixed(2)} kg</p>

            <p><strong>Altura:</strong> ${altura.toFixed(2)} m</p>

            <p><strong>Seu IMC é:</strong></p>

            <p class="valor">${imc.toFixed(2)}</p>

            <p><strong>Classificação:</strong></p>

            <p class="classificacao">${classificacao}</p>
        `;

    });

    // Função para proteger o texto do nome
    function escaparHTML(texto) {
        return texto.replace(/[&<>"']/g, function(caractere) {
            const caracteres = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return caracteres[caractere];
        });
    }

    // Limpar formulário
    formulario.addEventListener("reset", function() {

        resultado.style.display = "none";
        resultado.innerHTML = "";

    });

});
