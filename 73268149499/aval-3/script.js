
function adicionarLinha() {
    const corpo = document.getElementById("corpo-grade");

    const novaLinha = document.createElement("tr");

    // Cria a célula de horário
    const horario = document.createElement("td");
    horario.contentEditable = "true";
    horario.textContent = "Novo horário";

    novaLinha.appendChild(horario);

    // Cria as cinco células dos dias da semana
    for (let i = 0; i < 5; i++) {
        const celula = document.createElement("td");

        celula.contentEditable = "true";
        celula.textContent = "Nova disciplina";

        novaLinha.appendChild(celula);
    }

    corpo.appendChild(novaLinha);
}
