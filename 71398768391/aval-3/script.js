
let pacientes = [];

function validarPaciente(nome, idade, telefone, queixaPrincipal) {
    if (typeof nome !== "string" || nome.length < 3) {
        throw new Error("O nome deve ter, no mínimo, três caracteres");
    }

    if (idade < 1 || idade > 120) {
        throw new Error("Idade inválida");
    }

    if (typeof telefone !== "string" || telefone.length < 8) {
        throw new Error("Telefone inválido");
    }

    if (typeof queixaPrincipal !== "string" || queixaPrincipal.length < 3) {
        throw new Error("Informe a queixa principal");
    }
}

function cadastrarPaciente(nome, idade, telefone, queixaPrincipal, historicoMedico, alergias, medicamentos) {
    validarPaciente(nome, idade, telefone, queixaPrincipal);

    let novaFicha = {
        codigo: pacientes.length + 1,
        nome: nome,
        idade: idade,
        telefone: telefone,
        queixaPrincipal: queixaPrincipal,
        historicoMedico: historicoMedico,
        alergias: alergias,
        medicamentos: medicamentos
    };

    pacientes.push(novaFicha);

    console.log("Ficha de anamnese cadastrada com sucesso!");
}

function listarPacientes() {
    console.log(pacientes);
}

function buscarPaciente(codigoPaciente) {
    const paciente = pacientes.find(
        (p) => p.codigo === codigoPaciente
    );

    if (paciente) {
        console.log(paciente);
    } else {
        throw new Error("Paciente não encontrado");
    }
}

function atualizarFicha(codigoPaciente, novaQueixa) {
    const paciente = pacientes.find(
        (p) => p.codigo === codigoPaciente
    );

    if (paciente) {
        paciente.queixaPrincipal = novaQueixa;
        console.log("Ficha atualizada com sucesso!");
    } else {
        throw new Error("Paciente não encontrado");
    }
}

function excluirFicha(codigoPaciente) {
    const indice = pacientes.findIndex(
        (p) => p.codigo === codigoPaciente
    );

    if (indice !== -1) {
        pacientes.splice(indice, 1);
        console.log("Ficha excluída com sucesso!");
    } else {
        throw new Error("Paciente não encontrado");
    }
}

// EXEMPLO DE CADASTRO

cadastrarPaciente(
    "João Silva",
    25,
    "86999999999",
    "Dor de cabeça",
    "Sem histórico informado",
    "Nenhuma alergia informada",
    "Nenhum medicamento informado"
);

// LISTAR FICHAS
listarPacientes();
