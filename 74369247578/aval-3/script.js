// Sistema de Ficha de Anamnese

let pacientes = [];

function cadastrarPaciente(nome, idade, telefone, queixa, alergias, medicamentos) {
    let paciente = {
        nome: nome,
        idade: idade,
        telefone: telefone,
        queixa: queixa,
        alergias: alergias,
        medicamentos: medicamentos
    };

    pacientes.push(paciente);

    console.log("Paciente cadastrado com sucesso!");
}

function listarPacientes() {
    console.log("=== FICHA DE ANAMNESE ===");

    pacientes.forEach((paciente, index) => {
        console.log(`Paciente ${index + 1}`);
        console.log("Nome: " + paciente.nome);
        console.log("Idade: " + paciente.idade);
        console.log("Telefone: " + paciente.telefone);
        console.log("Queixa: " + paciente.queixa);
        console.log("Alergias: " + paciente.alergias);
        console.log("Medicamentos: " + paciente.medicamentos);
        console.log("-------------------------");
    });
}

function buscarPaciente(nome) {
    let paciente = pacientes.find(p => p.nome === nome);

    if (paciente) {
        console.log("Paciente encontrado!");
        console.log(paciente);
    } else {
        console.log("Paciente não encontrado!");
    }
}

function removerPaciente(nome) {
    let index = pacientes.findIndex(p => p.nome === nome);

    if (index !== -1) {
        pacientes.splice(index, 1);
        console.log("Paciente removido com sucesso!");
    } else {
        console.log("Paciente não encontrado!");
    }
}

// Testando o sistema

cadastrarPaciente(
    "Maria Silva",
    25,
    "99999-9999",
    "Dor de cabeça",
    "Alergia a dipirona",
    "Nenhum"
);

cadastrarPaciente(
    "João Santos",
    30,
    "98888-8888",
    "Dor nas costas",
    "Nenhuma",
    "Vitamina C"
);

listarPacientes();

buscarPaciente("Maria Silva");

removerPaciente("João Santos");

listarPacientes();