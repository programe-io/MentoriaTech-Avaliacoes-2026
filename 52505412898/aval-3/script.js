let pessoas = [];
let codigo = 1;
let editando = null;

const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let idade = Number(document.getElementById("idade").value);
    let altura = Number(document.getElementById("altura").value);
    let peso = Number(document.getElementById("peso").value);

    if (nome.length < 3) {
        erro.textContent = "Digite um nome válido.";
        return;
    }

    if (idade < 1 || idade > 120 || !Number.isInteger(idade)) {
        erro.textContent = "Digite uma idade válida.";
        return;
    }

    if (altura < 0.5 || altura > 2.5) {
        erro.textContent = "Digite uma altura válida.";
        return;
    }

    if (peso < 2 || peso > 500) {
        erro.textContent = "Digite um peso válido.";
        return;
    }

    erro.textContent = "";

    let imc = peso / (altura * altura);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    let pessoa = {
        id: codigo,
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: imc,
        classificacao: classificacao
    };

    if (editando !== null) {
        pessoa.id = editando;

        let indice = pessoas.findIndex(p => p.id === editando);

        pessoas[indice] = pessoa;

        editando = null;
        document.getElementById("salvar").textContent = "Cadastrar";
        document.getElementById("cancelar").hidden = true;

    } else {
        pessoas.push(pessoa);
        codigo++;
    }

    formulario.reset();
    mostrarPessoas();
});

function mostrarPessoas() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa) {
        tabela.innerHTML += `
            <tr>
                <td>${pessoa.nome}</td>
                <td>${pessoa.idade}</td>
                <td>${pessoa.altura.toFixed(2)}</td>
                <td>${pessoa.peso.toFixed(1)}</td>
                <td>${pessoa.imc.toFixed(2)}</td>
                <td>${pessoa.classificacao}</td>
                <td>
                    <button class="editar"
                        onclick="editarPessoa(${pessoa.id})">
                        Editar
                    </button>

                    <button class="excluir"
                        onclick="excluirPessoa(${pessoa.id})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

function editarPessoa(id) {
    let pessoa = pessoas.find(p => p.id === id);

    document.getElementById("nome").value = pessoa.nome;
    document.getElementById("idade").value = pessoa.idade;
    document.getElementById("altura").value = pessoa.altura;
    document.getElementById("peso").value = pessoa.peso;

    editando = id;

    document.getElementById("salvar").textContent = "Atualizar";
    document.getElementById("cancelar").hidden = false;
}

function excluirPessoa(id) {
    pessoas = pessoas.filter(p => p.id !== id);
    mostrarPessoas();
}

document.getElementById("cancelar").addEventListener("click", function() {
    formulario.reset();

    editando = null;

    document.getElementById("salvar").textContent = "Cadastrar";
    document.getElementById("cancelar").hidden = true;

    erro.textContent = "";
});