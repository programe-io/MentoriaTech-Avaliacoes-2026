
let pacientes = [];

function cadastrarPaciente() {
    let nome = prompt("Nome completo:");
    let idade = Number(prompt("Idade:"));
    let telefone = prompt("Telefone:");
    let endereco = prompt("Endereço:");

    let objetivo = prompt("Qual seu objetivo?");
    let alergias = prompt("Possui alergias? Quais?");
    let medicamentos = prompt("Utiliza medicamentos?");
    let doencas = prompt("Possui alguma doença?");
    let observacoes = prompt("Observações adicionais:");

    if (!nome || nome.trim() === "") {
        alert("Nome inválido!");
        return;
    }

    let paciente = {
        nome: nome,
        idade: idade,
        telefone: telefone,
        endereco: endereco,
        objetivo: objetivo,
        alergias: alergias,
        medicamentos: medicamentos,
        doencas: doencas,
        observacoes: observacoes
    };

    pacientes.push(paciente);

    alert("Ficha de anamnese cadastrada com sucesso!");
}

function listarPacientes() {
    if (pacientes.length === 0) {
        alert("Nenhum paciente cadastrado!");
        return;
    }

    let lista = "=== PACIENTES CADASTRADOS ===\n";

    pacientes.forEach((p, i) => {
        lista += `${i + 1} - ${p.nome} | ${p.idade} anos\n`;
    });

    alert(lista);
}

function consultarPaciente() {
    let nome = prompt("Digite o nome do paciente:");

    let paciente = pacientes.find(
        p => p.nome.toLowerCase() === nome.toLowerCase()
    );

    if (paciente) {
        alert(
            "=== FICHA DE ANAMNESE ===\n\n" +
            `Nome: ${paciente.nome}\n` +
            `Idade: ${paciente.idade}\n` +
            `Telefone: ${paciente.telefone}\n` +
            `Endereço: ${paciente.endereco}\n` +
            `Objetivo: ${paciente.objetivo}\n` +
            `Alergias: ${paciente.alergias}\n` +
            `Medicamentos: ${paciente.medicamentos}\n` +
            `Doenças: ${paciente.doencas}\n` +
            `Observações: ${paciente.observacoes}`
        );
    } else {
        alert("Paciente não encontrado!");
    }
}

function excluirPaciente() {
    let numero = Number(prompt("Digite o número do paciente:"));

    if (numero >= 1 && numero <= pacientes.length) {
        pacientes.splice(numero - 1, 1);
        alert("Paciente excluído com sucesso!");
    } else {
        alert("Paciente não encontrado!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== FICHA DE ANAMNESE ===\n\n" +
            "1 - Cadastrar paciente\n" +
            "2 - Listar pacientes\n" +
            "3 - Consultar ficha\n" +
            "4 - Excluir paciente\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                cadastrarPaciente();
                break;

            case "2":
                listarPacientes();
                break;

            case "3":
                consultarPaciente();
                break;

            case "4":
                excluirPaciente();
                break;

            case "0":
                alert("Sistema encerrado!");
                break;

            default:
                alert("Opção inválida!");
        }

    } while (opcao !== "0");
}

menu();
