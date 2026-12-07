
const form = document.getElementById("formAnamnese");
const lista = document.getElementById("listaPacientes");

// Recupera os pacientes salvos
let pacientes = JSON.parse(
    localStorage.getItem("pacientes") || "[]"
);

// Salvar anamnese
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        id: Date.now(),
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        telefone: document.getElementById("telefone").value,
        queixa: document.getElementById("queixa").value,
        historico: document.getElementById("historico").value,
        alergias: document.getElementById("alergias").value,
        descricaoAlergias: document.getElementById("descricaoAlergias").value,
        medicamentos: document.getElementById("medicamentos").value,
        observacoes: document.getElementById("observacoes").value
    };

    pacientes.push(paciente);

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );

    form.reset();

    mostrarPacientes();

    alert("Anamnese cadastrada com sucesso!");
});

// Exibir pacientes
function mostrarPacientes() {

    lista.innerHTML = "";

    if (pacientes.length === 0) {
        lista.innerHTML =
            '<p class="vazio">Nenhum paciente cadastrado.</p>';
        return;
    }

    pacientes.forEach(function(paciente) {

        const card = document.createElement("div");
        card.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        card.appendChild(titulo);

        const campos = [
            ["Idade", paciente.idade],
            ["Telefone", paciente.telefone],
            ["Queixa principal", paciente.queixa],
            ["Histórico de saúde", paciente.historico],
            ["Alergias", paciente.alergias],
            ["Descrição das alergias", paciente.descricaoAlergias],
            ["Medicamentos", paciente.medicamentos],
            ["Observações", paciente.observacoes]
        ];

        campos.forEach(function(campo) {
            const p = document.createElement("p");
            p.textContent = campo[0] + ": " + (campo[1] || "Não informado");
            card.appendChild(p);
        });

        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.className = "excluir";

        botao.addEventListener("click", function() {
            excluirPaciente(paciente.id);
        });

        card.appendChild(botao);

        lista.appendChild(card);
    });
}

// Excluir paciente
function excluirPaciente(id) {

    if (confirm("Deseja realmente excluir este cadastro?")) {

        pacientes = pacientes.filter(function(paciente) {
            return paciente.id !== id;
        });

        localStorage.setItem(
            "pacientes",
            JSON.stringify(pacientes)
        );

        mostrarPacientes();
    }
}

// Carregar pacientes ao abrir a página
mostrarPacientes();
