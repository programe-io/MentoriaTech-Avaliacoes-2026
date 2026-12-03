let pessoas = [];
let indiceEdicao = -1;

const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificação para adultos
function classificarIMC(imc, idade) {
    if (idade < 20) {
        return "Interpretação depende da idade e do sexo";
    }

    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Faixa de peso normal";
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

// Cadastrar ou atualizar pessoa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    erro.hidden = true;

    try {
        if (nome.length < 2) {
            throw new Error("Digite um nome válido.");
        }

        if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
            throw new Error("Digite uma idade válida.");
        }

        if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
            throw new Error("Digite uma altura válida.");
        }

        if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
            throw new Error("Digite um peso válido.");
        }

        const imc = calcularIMC(peso, altura);

        const pessoa = {
            nome,
            idade,
            altura,
            peso,
            imc,
            classificacao: classificarIMC(imc, idade)
        };

        if (indiceEdicao === -1) {
            pessoas.push(pessoa);
        } else {
            pessoas[indiceEdicao] = pessoa;
        }

        listarPessoas();
        limparFormulario();

    } catch (mensagem) {
        erro.textContent = mensagem.message;
        erro.hidden = false;
    }
});

// Listar pessoas
function listarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        valores.forEach(function(valor) {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn-editar";
        editar.onclick = function() {
            editarPessoa(indice);
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";
        excluir.onclick = function() {
            excluirPessoa(indice);
        };

        acoes.appendChild(editar);
        acoes.appendChild(excluir);

        linha.appendChild(acoes);
        tabela.appendChild(linha);
    });
}

// Editar pessoa
function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    indiceEdicao = indice;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;
}

// Excluir pessoa
function excluirPessoa(indice) {
    if (confirm("Deseja excluir este cadastro?")) {
        pessoas.splice(indice, 1);
        listarPessoas();
        limparFormulario();
    }
}

// Limpar formulário
function limparFormulario() {
    formulario.reset();

    indiceEdicao = -1;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    erro.hidden = true;
}

// Cancelar edição
btnCancelar.addEventListener("click", limparFormulario);