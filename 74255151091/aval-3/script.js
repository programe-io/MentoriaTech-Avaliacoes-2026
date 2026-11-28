
let pacientes = [];

const formulario = document.getElementById("formMedico");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let paciente = {
        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        cpf: document.getElementById("cpf").value,
        telefone: document.getElementById("telefone").value,
        queixa: document.getElementById("queixa").value,
        data: document.getElementById("dataAtendimento").value,
        setor: document.getElementById("setor").value,
        medico: document.getElementById("medico").value,
        situacao: document.getElementById("situacao").value
    };

    pacientes.push(paciente);

    mostrarPacientes();

    alert("Ficha médica cadastrada com sucesso!");

    formulario.reset();
});

function mostrarPacientes() {
    let registros = document.getElementById("registros");

    registros.innerHTML = "";

    pacientes.forEach((paciente, index) => {
        registros.innerHTML += `
            <div class="registro">
                <strong>${escapar(paciente.nome)}</strong>
                <p>CPF: ${escapar(paciente.cpf || "Não informado")}</p>
                <p>Atendimento: ${escapar(paciente.data)}</p>
                <p>Setor: ${escapar(paciente.setor)}</p>
                <p>Médico: ${escapar(paciente.medico || "Não informado")}</p>
                <p>Situação: ${escapar(paciente.situacao)}</p>

                <button onclick="excluirPaciente(${index})"
                    style="background:#d94b4b;color:white;margin-top:10px">
                    Excluir cadastro
                </button>
            </div>
        `;
    });

    if (pacientes.length === 0) {
        registros.innerHTML = "<p>Nenhum paciente cadastrado.</p>";
    }
}

function excluirPaciente(index) {
    if (confirm("Deseja excluir este cadastro?")) {
        pacientes.splice(index, 1);
        mostrarPacientes();
    }
}

function escapar(valor) {
    return String(valor).replace(/[&<>"']/g, function(letra) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[letra];
    });
}
