
let pessoas = [];
let indiceEdicao = null;

const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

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

function validarPessoa(nome, idade, altura, peso) {
    if (nome.trim().length < 3) {
        throw new Error("Digite um nome válido.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("Idade deve ser entre 1 e 120 anos.");
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        throw new Error("Altura deve ser entre 0.5 e 2.5 metros.");
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        throw new Error("Peso deve ser entre 2 e 500 kg.");
    }
}

function cadastrarPessoa(nome, idade, altura, peso) {
    validarPessoa(nome, idade, altura, peso);

    let novaPessoa = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: calcularIMC(peso, altura)
    };

    pessoas.push(novaPessoa);
}

function listarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach((pessoa, indice) => {
        let classificacao = classificarIMC(pessoa.imc);

        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>${classificacao}</td>
            <td>
                <button type="button" onclick="editarPessoa(${indice})">
                    Editar
                </button>
                <button type="button" onclick="excluirPessoa(${indice})">
                    Excluir
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

function atualizarPessoa(indice, nome, idade, altura, peso) {
    validarPessoa(nome, idade, altura, peso);

    pessoas[indice] = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: calcularIMC(peso, altura)
    };
}

function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    document.getElementById("input-nome").value = pessoa.nome;
    document.getElementById("input-idade").value = pessoa.idade;
    document.getElementById("input-altura").value = pessoa.altura;
    document.getElementById("input-peso").value = pessoa.peso;

    indiceEdicao = indice;

    document.getElementById("titulo-form").innerText = "Editar pessoa";
    document.getElementById("btn-salvar").innerText = "Atualizar";
    document.getElementById("btn-cancelar").hidden = false;
}

function excluirPessoa(indice) {
    pessoas.splice(indice, 1);
    listarPessoas();
}

function cancelarEdicao() {
    indiceEdicao = null;
    formulario.reset();

    document.getElementById("titulo-form").innerText = "Nova pessoa";
    document.getElementById("btn-salvar").innerText = "Salvar";
    document.getElementById("btn-cancelar").hidden = true;

    erro.hidden = true;
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        let nome = document.getElementById("input-nome").value;
        let idade = Number(document.getElementById("input-idade").value);
        let altura = Number(document.getElementById("input-altura").value);
        let peso = Number(document.getElementById("input-peso").value);

        if (indiceEdicao === null) {
            cadastrarPessoa(nome, idade, altura, peso);
        } else {
            atualizarPessoa(indiceEdicao, nome, idade, altura, peso);
        }

        listarPessoas();
        cancelarEdicao();

        erro.hidden = true;
        erro.innerText = "";

    } catch (error) {
        erro.innerText = error.message;
        erro.hidden = false;
    }
});

document.getElementById("btn-cancelar").addEventListener("click", cancelarEdicao);

listarPessoas();
