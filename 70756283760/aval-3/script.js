let fichasAnamnese = [];
let proximoCodigo = 1;

function validarFicha(nomePaciente, idade, queixaPrincipal, historicoMedico, alergias) {
    if (typeof nomePaciente !== "string" || nomePaciente.trim().length < 3) {
        throw new Error("Nome do paciente deve ter, no mínimo, três caracteres.");
    }

    if (typeof idade !== "number" || !Number.isInteger(idade) || idade < 0 || idade > 130) {
        throw new Error("Idade deve ser um número inteiro válido entre 0 e 130.");
    }

    if (typeof queixaPrincipal !== "string" || queixaPrincipal.trim().length < 5) {
        throw new Error("Queixa principal deve ter, no mínimo, cinco caracteres.");
    }

    if (typeof historicoMedico !== "string" || historicoMedico.trim().length === 0) {
        throw new Error("Histórico médico é obrigatório (informe 'Nenhum' se não houver).");
    }

    if (typeof alergias !== "string" || alergias.trim().length === 0) {
        throw new Error("Campo de alergias é obrigatório (informe 'Nenhuma' se não houver).");
    }
}

function cadastrarFicha(nomePaciente, idade, queixaPrincipal, historicoMedico = "Nenhum", alergias = "Nenhuma", medicamentosEmUso = "Nenhum") {
    validarFicha(nomePaciente, idade, queixaPrincipal, historicoMedico, alergias);

    const novaFicha = {
        codigo: proximoCodigo++,
        dataAtendimento: new Date().toLocaleDateString("pt-BR"),
        nomePaciente: nomePaciente.trim(),
        idade,
        queixaPrincipal: queixaPrincipal.trim(),
        historicoMedico: historicoMedico.trim(),
        alergias: alergias.trim(),
        medicamentosEmUso: typeof medicamentosEmUso === "string" && medicamentosEmUso.trim() !== ""
            ? medicamentosEmUso.trim()
            : "Nenhum"
    };

    fichasAnamnese.push(novaFicha);
    return novaFicha;
}

function listarFichas() {
    if (fichasAnamnese.length === 0) {
        console.log("Nenhuma ficha de anamnese cadastrada.");
        return;
    }

    console.table(fichasAnamnese);
}

function atualizarFicha(codigoFicha, dadosAtualizados) {
    const ficha = fichasAnamnese.find((item) => item.codigo === codigoFicha);

    if (!ficha) {
        throw new Error("Ficha de anamnese não encontrada.");
    }

    if (dadosAtualizados.queixaPrincipal !== undefined) {
        if (typeof dadosAtualizados.queixaPrincipal !== "string" || dadosAtualizados.queixaPrincipal.trim().length < 5) {
            throw new Error("Queixa principal deve ter, no mínimo, cinco caracteres.");
        }
        ficha.queixaPrincipal = dadosAtualizados.queixaPrincipal.trim();
    }

    if (dadosAtualizados.historicoMedico !== undefined) {
        if (typeof dadosAtualizados.historicoMedico !== "string" || dadosAtualizados.historicoMedico.trim().length === 0) {
            throw new Error("Histórico médico não pode ficar vazio.");
        }
        ficha.historicoMedico = dadosAtualizados.historicoMedico.trim();
    }

    if (dadosAtualizados.alergias !== undefined) {
        if (typeof dadosAtualizados.alergias !== "string" || dadosAtualizados.alergias.trim().length === 0) {
            throw new Error("Alergias não pode ficar vazio.");
        }
        ficha.alergias = dadosAtualizados.alergias.trim();
    }

    if (dadosAtualizados.medicamentosEmUso !== undefined) {
        ficha.medicamentosEmUso = dadosAtualizados.medicamentosEmUso.trim() || "Nenhum";
    }

    return ficha;
}

// --- Exemplo de uso ---
try {
    cadastrarFicha(
        "Ana Paula Souza",
        34,
        "Dores lombares frequentes há 2 semanas",
        "Hipertensão controlada",
        "Dipirona",
        "Losartana 50mg"
    );

    cadastrarFicha(
        "Carlos Eduardo Lima",
        28,
        "Avaliação de rotina e cansaço físico"
    );

    listarFichas();

    atualizarFicha(1, {
        alergias: "Dipirona e Penicilina",
        medicamentosEmUso: "Losartana 50mg e relaxante muscular"
    });

    listarFichas();
} catch (erro) {
    console.error("Erro:", erro.message);
}