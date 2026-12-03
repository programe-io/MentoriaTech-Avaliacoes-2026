
let fichas = [];

function validarFicha(nome, idade, motivo, sintomas) {

    if (typeof nome !== "string" || nome.length < 3) {
        throw new Error("Nome deve ter, no mínimo, três caracteres");
    }

    if (idade < 1 || idade > 120) {
        throw new Error("Idade deve ser válida");
    }

    if (typeof motivo !== "string" || motivo.length < 5) {
        throw new Error("Motivo deve ter, no mínimo, cinco caracteres");
    }

    if (typeof sintomas !== "string" || sintomas.length < 3) {
        throw new Error("Informe os sintomas");
    }
}

function cadastrarFicha(nome, idade, motivo, sintomas) {

    validarFicha(nome, idade, motivo, sintomas);

    let novaFicha = {
        codigo: fichas.length + 1,
        nome: nome,
        idade: idade,
        motivo: motivo,
        sintomas: sintomas
    };

    fichas.push(novaFicha);
}

function listarFichas() {
    console.log(fichas);
}

function atualizarMotivo(codigoFicha, novoMotivo) {

    if (typeof novoMotivo !== "string" || novoMotivo.length < 5) {
        throw new Error("Motivo deve ter, no mínimo, cinco caracteres");
    }

    const ficha = fichas.find(
        (item) => item.codigo === codigoFicha
    );

    if (ficha) {
        ficha.motivo = novoMotivo;
    } else {
        throw new Error("Ficha não encontrada");
    }
}
