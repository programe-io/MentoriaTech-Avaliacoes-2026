
let pessoas = [];
let pessoaEditando = null;

const formulario = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

// Calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar o IMC (referência para adultos)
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

// Mostrar mensagem de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpar mensagem
function limparErro() {
    erro.textContent = "";
    erro.hidden = true;
}

// Limpar formulário
function limparFormulario() {
    formulario.reset();
    pessoaEditando = null;
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;
    limparErro();
}

// Cadastrar ou atualizar pessoa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const nome = document.getElementById("input-nome").value.trim();
        const idade = Number(document.getElementById("input-idade").value);
        const altura = Number(document.getElementById("input-altura").value);
        const peso = Number(document.getElementById("input-peso").value);

        if (nome.length < 3) {
            throw new Error("Digite um nome válido.");
        }

        if (idade < 1 || idade > 120) {
            throw new Error("Digite uma idade válida.");
        }

        if (altura <= 0 || peso <= 0 ||
            !Number.isFinite(altura) ||
            !Number.isFinite(peso)) {
            throw new Error("Altura e peso devem ser maiores que zero.");
        }

        const imc = calcularIMC(peso, altura);

        const pessoa = {
            id: pessoaEditando || Date.now(),
            nome: nome,
            idade: idade,
            altura: altura,
            peso: peso,
            imc: imc,
            classificacao: classificarIMC(imc)
        };

        if (pessoaEditando !== null) {

            const indice = pessoas.findIndex(
                p => p.id === pessoaEditando
            );

            pessoas[indice] = pessoa;

        } else {

            pessoas.push(pessoa);

        }

        listarPessoas();
        limparFormulario();

    } catch (error) {

        mostrarErro(error.message);

    }

});

// Listar pessoas na tabela
function listarPessoas() {

    tabela.innerHTML = "";

    pessoas.forEach(pessoa => {

        const linha = document.createElement("tr");

        const valores = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2),
            pessoa.peso.toFixed(2),
            pessoa.imc.toFixed(2),
            pessoa.classificacao
        ];

        valores.forEach(valor => {

            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);

        });

        const celulaAcoes = document.createElement("td");
        celulaAcoes.className = "acoes";

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.className = "btn-editar";

        botaoEditar.addEventListener("click", function() {
            editarPessoa(pessoa.id);
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "btn-excluir";

        botaoExcluir.addEventListener("click", function() {
            excluirPessoa(pessoa.id);
        });

        celulaAcoes.appendChild(botaoEditar);
        celulaAcoes.appendChild(botaoExcluir);

        linha.appendChild(celulaAcoes);

        tabela.appendChild(linha);

    });

}

// Editar pessoa
function editarPessoa(id) {

    const pessoa = pessoas.find(p => p.id === id);

    if (!pessoa) {
        mostrarErro("Pessoa não encontrada.");
        return;
    }

    document.getElementById("input-nome").value = pessoa.nome;
    document.getElementById("input-idade").value = pessoa.idade;
    document.getElementById("input-altura").value = pessoa.altura;
    document.getElementById("input-peso").value = pessoa.peso;

    pessoaEditando = id;

    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    limparErro();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Excluir pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(p => p.id !== id);

    listarPessoas();

    if (pessoaEditando === id) {
        limparFormulario();
    }

}

// Cancelar edição
btnCancelar.addEventListener("click", function() {
    limparFormulario();
});

// Inicialização
listarPessoas();
