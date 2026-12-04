
let pessoas = [];

let contadorCodigo = 0;

// Gerar código automático
function gerarCodigo() {
    return ++contadorCodigo;
}

// Referência à tabela
const tabelaPessoas = document.getElementById("tabelaPessoas");

// Criar célula
function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

// Criar linha da tabela
function criarLinha(pessoa) {

    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2)));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1)));
    tr.appendChild(criarCelula(formatar(pessoa.imc, 2)));

    const tdClassificacao = document.createElement("td");

    tdClassificacao.textContent = pessoa.classificacao.texto;
    tdClassificacao.className = pessoa.classificacao.classe;

    tr.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");

    const botaoExcluir = document.createElement("button");

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "cancelar";

    botaoExcluir.onclick = function() {
        excluirPessoa(pessoa.id);
    };

    tdAcoes.appendChild(botaoExcluir);

    tr.appendChild(tdAcoes);

    return tr;
}

// Renderizar tabela
function render() {

    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.className = "vazio";
        td.textContent = "Nenhuma pessoa cadastrada ainda.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);

        return;
    }

    pessoas.forEach(pessoa => {

        const linha = criarLinha(pessoa);

        tabelaPessoas.appendChild(linha);

    });
}

// ==============================
// FUNÇÕES DE NEGÓCIO
// ==============================

// Calcular IMC
function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}

// Classificar IMC
function classificarIMC(imc) {

    if (imc < 18.5) {

        return {
            texto: "Abaixo do peso",
            classe: "abaixo"
        };

    } else if (imc < 25) {

        return {
            texto: "Peso normal",
            classe: "normal"
        };

    } else if (imc < 30) {

        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };

    } else if (imc < 35) {

        return {
            texto: "Obesidade grau I",
            classe: "obesidade"
        };

    } else if (imc < 40) {

        return {
            texto: "Obesidade grau II",
            classe: "obesidade"
        };

    } else {

        return {
            texto: "Obesidade grau III",
            classe: "obesidade"
        };

    }

}

// Formatar números
function formatar(valor, casas) {

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });

}

// Excluir pessoa
function excluirPessoa(id) {

    if (!confirm("Deseja excluir este paciente?")) {
        return;
    }

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    render();

}

// Inicializar tabela
render();
