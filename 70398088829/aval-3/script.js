
const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value.trim(),
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value.trim(),
        email: document.getElementById("email").value.trim(),
        profissao: document.getElementById("profissao").value.trim(),
        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value.trim(),
        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value.trim(),
        medicamento: document.getElementById("medicamento").value,
        qualMedicamento: document.getElementById("qualMedicamento").value.trim(),
        motivo: document.getElementById("motivo").value.trim(),
        observacoes: document.getElementById("observacoes").value.trim()
    };

    if (!paciente.nome || !paciente.nascimento ||
        !paciente.telefone || !paciente.motivo) {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h3>Anamnese cadastrada com sucesso!</h3>
        <p><strong>Paciente:</strong> ${escaparHTML(paciente.nome)}</p>
        <p><strong>Nascimento:</strong> ${escaparHTML(paciente.nascimento)}</p>
        <p><strong>Telefone:</strong> ${escaparHTML(paciente.telefone)}</p>
        <p><strong>E-mail:</strong> ${escaparHTML(paciente.email)}</p>
        <p><strong>Profissão:</strong> ${escaparHTML(paciente.profissao)}</p>
        <p><strong>Possui doença:</strong> ${paciente.doenca}</p>
        <p><strong>Doença:</strong> ${escaparHTML(paciente.qualDoenca)}</p>
        <p><strong>Possui alergia:</strong> ${paciente.alergia}</p>
        <p><strong>Alergias:</strong> ${escaparHTML(paciente.qualAlergia)}</p>
        <p><strong>Utiliza medicamentos:</strong> ${paciente.medicamento}</p>
        <p><strong>Medicamentos:</strong> ${escaparHTML(paciente.qualMedicamento)}</p>
        <p><strong>Motivo da consulta:</strong> ${escaparHTML(paciente.motivo)}</p>
        <p><strong>Observações:</strong> ${escaparHTML(paciente.observacoes)}</p>
    `;

    resultado.style.display = "block";

    resultado.scrollIntoView({ behavior: "smooth" });
});

function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto;
    return elemento.innerHTML;
}

formulario.addEventListener("reset", function() {
    document.getElementById("resultado").style.display = "none";
});
