
const formulario = document.getElementById("ficha");

document.getElementById("dataAtendimento").value =
    new Date().toISOString().split("T")[0];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    if (!nome) {
        alert("Preencha o nome do paciente!");
        return;
    }

    const ficha = {
        nome: nome,
        nascimento: document.getElementById("nascimento").value,
        cpf: document.getElementById("cpf").value,
        telefone: document.getElementById("telefone").value,
        data: document.getElementById("dataAtendimento").value,
        medico: document.getElementById("medico").value,
        motivo: document.getElementById("motivo").value,
        sintomas: document.getElementById("sintomas").value,
        alergias: document.getElementById("alergias").value,
        medicamentos: document.getElementById("medicamentos").value,
        diagnostico: document.getElementById("diagnostico").value,
        observacoes: document.getElementById("observacoes").value
    };

    console.log("Ficha médica:", ficha);

    document.getElementById("mensagem").innerText =
        "✓ Ficha preenchida com sucesso!";

    alert("Ficha preenchida com sucesso!");
});
