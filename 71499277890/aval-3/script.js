
const formIMC = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");

formIMC.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validar os dados
    if (nome === "") {
        alert("Informe o nome do paciente.");
        return;
    }

    if (!Number.isFinite(peso) || peso <= 0) {
        alert("Informe um peso válido.");
        return;
    }

    if (!Number.isFinite(altura) || altura <= 0) {
        alert("Informe uma altura válida.");
        return;
    }

    // Calcular IMC
    const imc = peso / (altura * altura);

    // Exibir resultado
    resultado.innerHTML = `
        <div class="resultado-box">
            <p><strong>Paciente:</strong> ${escapeHTML(nome)}</p>

            <p><strong>Peso:</strong> ${peso} kg</p>

            <p><strong>Altura:</strong> ${altura} m</p>

            <p class="imc-valor">IMC: ${imc.toFixed(2)}</p>

            <p><strong>Informação:</strong> O IMC é um cálculo que relaciona
            peso e altura.</p>

            <p>
                A interpretação do IMC depende de fatores como idade e
                desenvolvimento. O resultado não é um diagnóstico de saúde.
            </p>
        </div>
    `;

    formIMC.reset();
});

// Evitar interpretar texto digitado como HTML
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
