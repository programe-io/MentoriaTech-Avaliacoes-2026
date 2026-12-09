
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

// Salvar dados no navegador
function salvarDados() {

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );

}

// Cadastrar ficha
document.getElementById("formAnamnese")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const paciente = {

        id: Date.now(),

        nome: document.getElementById("nome").value.trim(),

        nascimento: document.getElementById("nascimento").value,

        sexo: document.getElementById("sexo").value,

        telefone: document.getElementById("telefone").value,

        email: document.getElementById("email").value,

        endereco: document.getElementById("endereco").value,

        queixa: document.getElementById("queixa").value,

        tempoQueixa: document.getElementById("tempoQueixa").value,

        doenca: document.getElementById("doenca").value,

        quaisDoencas: document.getElementById("quaisDoencas").value,

        alergia: document.getElementById("alergia").value,

        quaisAlergias: document.getElementById("quaisAlergias").value,

        medicamento: document.getElementById("medicamento").value,

        quaisMedicamentos: document.getElementById("quaisMedicamentos").value,

        historicoFamiliar: document.getElementById("historicoFamiliar").value,

        doencasFamilia: document.getElementById("doencasFamilia").value,

        atividade: document.getElementById("atividade").value,

        fuma: document.getElementById("fuma").value,

        alcool: document.getElementById("alcool").value,

        alimentacao: document.getElementById("alimentacao").value,

        observacoes: document.getElementById("observacoes").value,

        profissional: document.getElementById("profissional").value

    };

    pacientes.push(paciente);

    salvarDados();

    listarPacientes();

    this.reset();

    alert("Ficha cadastrada com sucesso!");

});

// Listar pacientes
function listarPacientes() {

    const lista = document.getElementById("listaPacientes");

    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    const resultado = pacientes.filter(paciente =>
        paciente.nome.toLowerCase().includes(pesquisa)
    );

    resultado.forEach(paciente => {

        const div = document.createElement("div");

        div.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        const telefone = document.createElement("p");
        telefone.textContent =
            "Telefone: " + (paciente.telefone || "Não informado");

        const queixa = document.createElement("p");
        queixa.textContent =
            "Queixa: " + (paciente.queixa || "Não informada");

        const profissional = document.createElement("p");
        profissional.textContent =
            "Profissional: " + (paciente.profissional || "Não informado");

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir ficha";

        excluir.onclick = function() {
            excluirPaciente(paciente.id);
        };

        const detalhes = document.createElement("button");
        detalhes.className = "salvar";
        detalhes.textContent = "Ver ficha";

        detalhes.onclick = function() {
            verFicha(paciente.id);
        };

        div.append(
            titulo,
            telefone,
            queixa,
            profissional,
            detalhes,
            excluir
        );

        lista.appendChild(div);

    });

}

// Visualizar ficha
function verFicha(id) {

    const paciente = pacientes.find(
        p => p.id === id
    );

    if (!paciente) return;

    const dados = [
        ["Nome", paciente.nome],
        ["Nascimento", paciente.nascimento],
        ["Sexo", paciente.sexo],
        ["Telefone", paciente.telefone],
        ["E-mail", paciente.email],
        ["Endereço", paciente.endereco],
        ["Queixa principal", paciente.queixa],
        ["Tempo da queixa", paciente.tempoQueixa],
        ["Doenças", paciente.quaisDoencas],
        ["Alergias", paciente.quaisAlergias],
        ["Medicamentos", paciente.quaisMedicamentos],
        ["Histórico familiar", paciente.doencasFamilia],
        ["Atividade física", paciente.atividade],
        ["Fuma", paciente.fuma],
        ["Consome álcool", paciente.alcool],
        ["Alimentação", paciente.alimentacao],
        ["Observações", paciente.observacoes],
        ["Profissional", paciente.profissional]
    ];

    const texto = dados.map(([campo, valor]) =>
        campo + ": " + (valor || "Não informado")
    ).join("\n\n");

    alert(texto);

}

// Excluir ficha
function excluirPaciente(id) {

    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    pacientes = pacientes.filter(
        paciente => paciente.id !== id
    );

    salvarDados();

    listarPacientes();

    alert("Ficha excluída com sucesso!");

}

// Inicializar sistema
listarPacientes();
