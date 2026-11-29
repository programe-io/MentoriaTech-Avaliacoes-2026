
const formulario = document.getElementById("imcForm");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Capturar os dados
    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar os campos
    if (
        nome === "" ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        resultado.innerHTML = `
            <p class="mensagem">
                Preencha todos os campos com dados válidos.
            </p>
        `;
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Exibir o resultado
    resultado.innerHTML = `
        <h3>Resultado do cálculo</h3>

        <p class="mensagem">
            Paciente: <strong>${nome.replace(/[&<>"']/g, "")}</strong>
        </p>

        <p class="mensagem">Seu IMC calculado foi:</p>

        <div class="valor">${imc.toFixed(2)}</div>

        <p class="mensagem">
            Cálculo realizado com sucesso!
        </p>

        <p class="mensagem">
            Para adolescentes, a interpretação do IMC
            depende da idade e do sexo.
        </p>
    `;

});
