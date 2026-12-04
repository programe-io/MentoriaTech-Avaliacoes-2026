
let pessoas = [];
let contadorCodigo = 1;
let codigoEditando = null;

// REFERÊNCIAS HTML
const formPessoa = document.getElementById("formPessoa");
const tabelaPessoas = document.getElementById("tabelaPessoas");
const erro = document.getElementById("erro");

// GERAR IDENTIFICADOR
function gerarCodigo() {
    return contadorCodigo++;
}

// CALCULAR IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// CLASSIFICAR IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade grau I";
    } else if (imc < 40) {
        return "Obesidade grau II";
    } else {
        return "Obesidade grau III";
    }
}

// FORMATAR NÚMEROS
function formatar(valor, casas = 2) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

// CRIAR CÉLULA
function criarCelula(valor) {
    const td = document.createElement("td");
    td.textContent = valor;
    return td;
}

// CRIAR LINHA
function criarLinha(pessoa) {
    const tr = document.createElement("tr");

    tr.dataset.id = pessoa.id;

    tr.appendChild(criarCelula(pessoa.id));
    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura)));
    tr.appendChild(criarCelula(formatar(pessoa.peso)));
    tr.appendChild(criarCelula(formatar(pessoa.imc)));
    tr.appendChild(criarCelula(pessoa.classificacao));

    const tdAcoes = document.createElement("td");

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.className = "editar";
    botaoEditar.addEventListener("click", function() {
        editarPessoa(pessoa.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "excluir";
    botaoExcluir.addEventListener("click", function() {
        excluirPessoa(pessoa.id);
    });

    tdAcoes.appendChild(botaoEditar);
    tdAcoes.appendChild(botaoExcluir);

    tr.appendChild(tdAcoes);

    return tr;
}

// RENDERIZAR TABELA
function render() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 8;
        td.className = "vazio";
        td.textContent = "Nenhuma pessoa cadastrada ainda.";

        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
    } else {
        pessoas.forEach(function(pessoa) {
            tabelaPessoas.appendChild(criarLinha(pessoa));
        });
    }

    atualizarResumo();
}

// ATUALIZAR RESUMO
function atualizarResumo() {
    document.getElementById("total").textContent = pessoas.length;

    if (pessoas.length === 0) {
        document.getElementById("media").textContent = "0,00";
        return;
    }

    const soma = pessoas.reduce(function(total, pessoa) {
        return total + pessoa.imc;
    }, 0);

    const media = soma / pessoas.length;

    document.getElementById("media").textContent = formatar(media);
}

// SALVAR PACIENTE
formPessoa.addEventListener("submit", function(event) {
    event.preventDefault();

    erro.textContent = "";

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    // VALIDAR DADOS
    if (!nome || nome.length > 50 ||
        !Number.isInteger(idade) || idade < 1 || idade > 120 ||
        !Number.isFinite(altura) || altura < 0.5 || altura > 2.5 ||
        !Number.isFinite(peso) || peso < 1 || peso > 500) {

        erro.textContent = "Preencha todos os campos corretamente.";
        return;
    }

    const imc = calcularIMC(peso, altura);

    const pessoa = {
        id: codigoEditando ?? gerarCodigo(),
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: classificarIMC(imc)
    };

    if (codigoEditando !== null) {
        pessoas = pessoas.map(function(item) {
            return item.id === codigoEditando ? pessoa : item;
        });

        codigoEditando = null;
        formPessoa.querySelector(".salvar").textContent = "Salvar paciente";

    } else {
        pessoas.push(pessoa);
    }

    formPessoa.reset();
    render();
});

// CANCELAR CADASTRO
formPessoa.addEventListener("reset", function() {
    codigoEditando = null;
    erro.textContent = "";
    formPessoa.querySelector(".salvar").textContent = "Salvar paciente";
});

// EDITAR PACIENTE
function editarPessoa(id) {
    const pessoa = pessoas.find(function(item) {
        return item.id === id;
    });

    if (!pessoa) return;

    document.getElementById("nome").value = pessoa.nome;
    document.getElementById("idade").value = pessoa.idade;
    document.getElementById("altura").value = pessoa.altura;
    document.getElementById("peso").value = pessoa.peso;

    codigoEditando = id;

    formPessoa.querySelector(".salvar").textContent = "Atualizar paciente";

    document.getElementById("nome").focus();
}

// EXCLUIR PACIENTE
function excluirPessoa(id) {
    const confirmar = confirm("Deseja excluir este cadastro?");

    if (!confirmar) return;

    pessoas = pessoas.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    if (codigoEditando === id) {
        formPessoa.reset();
    }

    render();
}

// INICIAR SISTEMA
render();
