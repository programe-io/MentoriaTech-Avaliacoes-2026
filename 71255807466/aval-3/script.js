
const form = document.getElementById("formAnamnese");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value.trim(),
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        profissao: document.getElementById("profissao").value,

        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value,
        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value,
        medicamento: document.getElementById("medicamento").value,
        qualMedicamento: document.getElementById("qualMedicamento").value,

        atividade: document.getElementById("atividade").value,
        alimentacao: document.getElementById("alimentacao").value,
        sono: document.getElementById("sono").value,

        queixa: document.getElementById("queixa").value,
        observacoes: document.getElementById("observacoes").value
    };

    if (!paciente.nome || !paciente.nascimento) {
        alert("Preencha o nome e a data de nascimento!");
        return;
    }

    const campos = [
        ["Nome completo", paciente.nome],
        ["Data de nascimento", paciente.nascimento],
        ["Telefone", paciente.telefone],
        ["E-mail", paciente.email],
        ["Profissão", paciente.profissao],
        ["Possui doença?", paciente.doenca],
        ["Qual doença?", paciente.qualDoenca],
        ["Possui alergia?", paciente.alergia],
        ["Quais alergias?", paciente.qualAlergia],
        ["Utiliza medicamentos?", paciente.medicamento],
        ["Quais medicamentos?", paciente.qualMedicamento],
        ["Pratica atividade física?", paciente.atividade],
        ["Alimentação", paciente.alimentacao],
        ["Qualidade do sono", paciente.sono],
        ["Queixa principal", paciente.queixa],
        ["Observações", paciente.observacoes]
    ];

    const resultado = document.getElementById("dadosPaciente");

    resultado.innerHTML = "";

    campos.forEach(([titulo, valor]) => {
        const paragrafo = document.createElement("p");
        const forte = document.createElement("strong");

        forte.textContent = titulo + ": ";
        paragrafo.appendChild(forte);
        paragrafo.appendChild(
            document.createTextNode(valor || "Não informado")
        );

        resultado.appendChild(paragrafo);
    });

    document.getElementById("resultado").hidden = false;

    alert("Ficha de anamnese cadastrada com sucesso!");
});
