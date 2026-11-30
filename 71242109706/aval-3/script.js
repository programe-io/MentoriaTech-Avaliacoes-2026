
const formIMC = document.getElementById("formIMC");
const mensagemInicial = document.getElementById("mensagemInicial");
const resultadoDados = document.getElementById("resultadoDados");

formIMC.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar informações
    if (nome.length === 0) {
        alert("Digite o nome do paciente.");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Digite um peso válido.");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Digite uma altura válida.");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    // Exibir resultado
    mensagemInicial.textContent = "Cálculo realizado com sucesso!";

    resultadoDados.innerHTML = `
        <div class="info">
            <p><strong>Paciente:</strong> ${escapeHTML(nome)}</p>

            <p><strong>Peso informado:</strong> ${peso} kg</p>

            <p><strong>Altura informada:</strong> ${altura} m</p>

            <p class="valor-imc">
                IMC: ${imc.toFixed(2)}
            </p>

            <p>
                <strong>Informação:</strong>
                O IMC é uma medida calculada a partir do peso e da altura.
            </p>

            <p class="aviso">
                O resultado isolado não determina a condição de saúde.
                Para crianças e adolescentes, a interpretação depende também
                da idade e do desenvolvimento. Consulte um profissional
                de saúde para uma avaliação adequada.
            </p>
        </div>
    `;
});

// Proteção para exibir o nome como texto
function escapeHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function(caractere) {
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
