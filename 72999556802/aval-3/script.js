
let pacientes = [];

const formulario = document.getElementById("formAnamnese");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let paciente = {

        nome: document.getElementById("nome").value,
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        endereco: document.getElementById("endereco").value,

        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value,

        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value,

        medicamento: document.getElementById("medicamento").value,
        quaisMedicamentos: document.getElementById("quaisMedicamentos").value,

        sintomas: document.getElementById("sintomas").value,

        cirurgia: document.getElementById("cirurgia").value,

        observacoes: document.getElementById("observacoes").value

    };

    pacientes.push(paciente);

    alert("Ficha cadastrada com sucesso!");

    formulario.reset();

    mostrarPacientes();

});

function mostrarPacientes() {

    let lista = document.getElementById("listaPacientes");

    lista.innerHTML = "";

    pacientes.forEach(function(paciente, index) {

        let div = document.createElement("div");

        div.className = "paciente";

        let titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        let informacoes = document.createElement("p");

        informacoes.textContent =
            "Nascimento: " + paciente.nascimento +
            " | Telefone: " + paciente.telefone +
            " | E-mail: " + paciente.email;

        let historico = document.createElement("p");

        historico.textContent =
            "Doença: " + paciente.doenca +
            " | Alergia: " + paciente.alergia +
            " | Medicamentos: " + paciente.medicamento;

        let sintomas = document.createElement("p");

        sintomas.textContent =
            "Sintomas: " + paciente.sintomas;

        let observacoes = document.createElement("p");

        observacoes.textContent =
            "Observações: " + paciente.observacoes;

        let botao = document.createElement("button");

        botao.textContent = "Excluir ficha";
        botao.className = "excluir";

        botao.onclick = function() {
            excluirPaciente(index);
        };

        div.appendChild(titulo);
        div.appendChild(informacoes);
        div.appendChild(historico);
        div.appendChild(sintomas);
        div.appendChild(observacoes);
        div.appendChild(botao);

        lista.appendChild(div);

    });

}

function excluirPaciente(index) {

    let confirmar = confirm(
        "Deseja excluir esta ficha?"
    );

    if (confirmar) {

        pacientes.splice(index, 1);

        mostrarPacientes();

        alert("Ficha excluída com sucesso!");

    }

}
