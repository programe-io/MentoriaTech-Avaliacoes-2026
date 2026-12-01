
const formulario = document.getElementById("formAnamnese");
const listaPacientes = document.getElementById("listaPacientes");

let pacientes = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        id: Date.now(),
        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        cpf: document.getElementById("cpf").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        sexo: document.getElementById("sexo").value,
        queixa: document.getElementById("queixa").value,
        sintomas: document.getElementById("sintomas").value,
        doencas: document.getElementById("doencas").value,
        alergias: document.getElementById("alergias").value,
        medicamentos: document.getElementById("medicamentos").value,
        familia: document.getElementById("familia").value,
        observacoes: document.getElementById("observacoes").value
    };

    pacientes.push(paciente);

    mostrarPacientes();

    formulario.reset();

    alert("Ficha de anamnese cadastrada com sucesso!");
});

function mostrarPacientes() {
    listaPacientes.innerHTML = "";

    pacientes.forEach(function(paciente) {
        const div = document.createElement("div");
        div.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        const campos = [
            ["Nascimento", paciente.nascimento],
            ["CPF", paciente.cpf],
            ["Telefone", paciente.telefone],
            ["Endereço", paciente.endereco],
            ["Sexo", paciente.sexo],
            ["Queixa principal", paciente.queixa],
            ["Sintomas", paciente.sintomas],
            ["Doenças pré-existentes", paciente.doencas],
            ["Alergias", paciente.alergias],
            ["Medicamentos", paciente.medicamentos],
            ["Histórico familiar", paciente.familia],
            ["Observações", paciente.observacoes]
        ];

        div.appendChild(titulo);

        campos.forEach(function(campo) {
            const paragrafo = document.createElement("p");
            paragrafo.textContent =
                campo[0] + ": " + (campo[1] || "Não informado");
            div.appendChild(paragrafo);
        });

        const botao = document.createElement("button");
        botao.textContent = "Excluir ficha";
        botao.className = "excluir";

        botao.addEventListener("click", function() {
            excluirPaciente(paciente.id);
        });

        div.appendChild(botao);
        listaPacientes.appendChild(div);
    });
}

function excluirPaciente(id) {
    pacientes = pacientes.filter(function(paciente) {
        return paciente.id !== id;
    });

    mostrarPacientes();
}
