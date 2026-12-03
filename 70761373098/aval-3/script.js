
let pessoas = [];
let codigoEdicao = null;

const formulario = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Validar os dados da pessoa
function validarPessoa(nome, idade, altura, peso) {

    if (nome.trim().length < 3) {
        throw new Error("O nome deve ter pelo menos três caracteres.");
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        throw new Error("A idade deve estar entre 1 e 120 anos.");
    }

    if (altura < 0.5 || altura > 2.5) {
        throw new Error("A altura deve estar entre 0,5 e 2,5 metros.");
    }

    if (peso < 2 || peso > 500) {
        throw new Error("O peso deve estar entre 2 e 500 kg.");
    }
}

// Calcular o IMC
function calcularIMC(altura, peso) {
    return peso / (altura * altura);
}

// Classificar o IMC
function classificarIMC(imc) {

    if (imc < 18.5) {
        return "Abaixo do peso";
    }
    else if (imc < 25) {
        return "Peso normal";
    }
    else if (imc < 30) {
        return "Sobrepeso";
    }
    else if (imc < 35) {
        return "Obesidade I";
    }
    else if (imc < 40) {
        return "Obesidade II";
    }
    else {
        return "Obesidade III";
    }
}

// Cadastrar ou atualizar uma pessoa
function cadastrarPessoa(nome, idade, altura, peso) {

    validarPessoa(nome, idade, altura, peso);

    const imc = calcularIMC(altura, peso);

    if (codigoEdicao !== null) {

        const pessoa = pessoas.find(p => p.codigo === codigoEdicao);

        if (!pessoa) {
            throw new Error("Pessoa não encontrada.");
        }

        pessoa.nome = nome.trim();
        pessoa.idade = idade;
        pessoa.altura = altura;
        pessoa.peso = peso;
        pessoa.imc = imc;
        pessoa.classificacao = classificarIMC(imc);

    } else {

        const novaPessoa = {
            codigo: pessoas.length > 0
                ? Math.max(...pessoas.map(p => p.codigo)) + 1
                : 1,

            nome: nome.trim(),
            idade: idade,
            altura: altura,
            peso: peso,
            imc: imc,
            classificacao: classificarIMC(imc)
        };

        pessoas.push(novaPessoa);
    }

    listarPessoas();
    limparFormulario();
}

// Listar pessoas na tabela
function listarPessoas() {

    tabela.innerHTML = "";

    pessoas.forEach(pessoa => {

        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2) + " m",
            pessoa.peso.toFixed(1) + " kg",
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        dados.forEach(dado => {
            const coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);
        });

        const colunaAcoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-editar";

        btnEditar.addEventListener("click", () => {
            editarPessoa(pessoa.codigo);
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";

        btnExcluir.addEventListener("click", () => {
            excluirPessoa(pessoa.codigo);
        });

        colunaAcoes.appendChild(btnEditar);
        colunaAcoes.appendChild(btnExcluir);

        linha.appendChild(colunaAcoes);

        tabela.appendChild(linha);
    });
}

// Editar uma pessoa
function editarPessoa(codigo) {

    const pessoa = pessoas.find(p => p.codigo === codigo);

    if (pessoa) {

        codigoEdicao = codigo;

        inputNome.value = pessoa.nome;
        inputIdade.value = pessoa.idade;
        inputAltura.value = pessoa.altura;
        inputPeso.value = pessoa.peso;

        tituloForm.textContent = "Editar pessoa";
        btnSalvar.textContent = "Atualizar";
        btnCancelar.hidden = false;

        erro.hidden = true;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

// Excluir uma pessoa
function excluirPessoa(codigo) {

    const pessoa = pessoas.find(p => p.codigo === codigo);

    if (pessoa && confirm("Deseja realmente excluir esta pessoa?")) {

        pessoas = pessoas.filter(p => p.codigo !== codigo);

        if (codigoEdicao === codigo) {
            limparFormulario();
        }

        listarPessoas();
    }
}

// Limpar formulário
function limparFormulario() {

    formulario.reset();

    codigoEdicao = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    erro.textContent = "";
    erro.hidden = true;
}

// Enviar formulário
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const nome = inputNome.value;
        const idade = Number(inputIdade.value);
        const altura = Number(inputAltura.value);
        const peso = Number(inputPeso.value);

        cadastrarPessoa(nome, idade, altura, peso);

    } catch (error) {

        erro.textContent = error.message;
        erro.hidden = false;
    }
});

// Cancelar edição
btnCancelar.addEventListener("click", function() {
    limparFormulario();
});
