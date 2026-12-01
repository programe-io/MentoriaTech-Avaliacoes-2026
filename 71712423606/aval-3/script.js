
class FichaAnamnese {
    constructor() {
        this.pacientes = [];
        this.proximoId = 1;
    }

    cadastrar(dados) {
        const paciente = {
            id: this.proximoId++,
            nome: dados.nome,
            idade: dados.idade,
            telefone: dados.telefone,
            profissao: dados.profissao,
            motivoConsulta: dados.motivoConsulta,
            problemasSaude: dados.problemasSaude,
            medicamentos: dados.medicamentos,
            alergias: dados.alergias,
            cirurgias: dados.cirurgias,
            historicoFamiliar: dados.historicoFamiliar,
            observacoes: dados.observacoes
        };

        this.pacientes.push(paciente);
        console.log("Ficha cadastrada com sucesso!");
    }

    listar() {
        console.log("\n=== FICHAS DE ANAMNESE ===");

        if (this.pacientes.length === 0) {
            console.log("Nenhuma ficha cadastrada.");
            return;
        }

        this.pacientes.forEach(paciente => {
            console.log(
                `ID: ${paciente.id} | Nome: ${paciente.nome} | Idade: ${paciente.idade}`
            );
        });
    }

    consultar(id) {
        const paciente = this.pacientes.find(p => p.id === id);

        if (!paciente) {
            console.log("Paciente não encontrado!");
            return;
        }

        console.log("\n=== FICHA DO PACIENTE ===");
        console.log(paciente);
    }

    atualizar(id, novosDados) {
        const paciente = this.pacientes.find(p => p.id === id);

        if (!paciente) {
            console.log("Paciente não encontrado!");
            return;
        }

        Object.assign(paciente, novosDados);
        console.log("Ficha atualizada com sucesso!");
    }

    excluir(id) {
        const tamanho = this.pacientes.length;

        this.pacientes = this.pacientes.filter(p => p.id !== id);

        if (this.pacientes.length === tamanho) {
            console.log("Paciente não encontrado!");
        } else {
            console.log("Ficha excluída!");
        }
    }
}

// Criando o sistema
const anamnese = new FichaAnamnese();

// Cadastrando paciente
anamnese.cadastrar({
    nome: "João Silva",
    idade: 30,
    telefone: "11999999999",
    profissao: "Professor",
    motivoConsulta: "Avaliação inicial",
    problemasSaude: "Nenhum informado",
    medicamentos: "Nenhum informado",
    alergias: "Nenhuma informada",
    cirurgias: "Nenhuma informada",
    historicoFamiliar: "Hipertensão",
    observacoes: "Paciente em avaliação"
});

// Listando fichas
anamnese.listar();

// Consultando paciente
anamnese.consultar(1);

// Atualizando informações
anamnese.atualizar(1, {
    telefone: "11888888888",
    observacoes: "Retorno agendado"
});

// Consultando novamente
anamnese.consultar(1);

// Excluindo ficha
anamnese.excluir(1);

// Listagem final
anamnese.listar();
