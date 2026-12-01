
let pacientes = [];

function validarPaciente(paciente) {
    return paciente.nome.trim() !== "" &&
           paciente.idade > 0;
}

function cadastrarPaciente(paciente) {
    if (!validarPaciente(paciente)) {
        alert("Preencha os dados corretamente!");
        return;
    }

    pacientes.push(paciente);
    render();
}

function render() {
    const lista = document.getElementById("lista-pacientes");

    lista.innerHTML = "";

    pacientes.forEach((paciente, index) => {
        lista.innerHTML += `
            <div class="paciente">
                <h3>${paciente.nome}</h3>
                <p>Idade: ${paciente.idade}</p>
                <p>Telefone: ${paciente.telefone}</p>
                <p>Doença: ${paciente.doenca} - ${paciente.qualDoenca}</p>
                <p>Medicamento: ${paciente.medicamento} - ${paciente.qualMedicamento}</p>
                <p>Alergia: ${paciente.alergia} - ${paciente.qualAlergia}</p>
                <p>Observações: ${paciente.observacoes}</p>

                <button onclick="removerPaciente(${index})">
                    Excluir
                </button>
            </div>
        `;
    });
}

function removerPaciente(index) {
    pacientes.splice(index, 1);
    render();
}

document.getElementById("form-anamnese")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        nome: document.getElementById("nome").value,
        idade: Number(document.getElementById("idade").value),
        telefone: document.getElementById("telefone").value,
        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value,
        medicamento: document.getElementById("medicamento").value,
        qualMedicamento: document.getElementById("qualMedicamento").value,
        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value,
        observacoes: document.getElementById("observacoes").value
    };

    cadastrarPaciente(paciente);

    this.reset();
});
