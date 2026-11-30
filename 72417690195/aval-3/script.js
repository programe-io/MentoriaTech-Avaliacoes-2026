
const form = document.getElementById("form-pessoa");
const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");

let pessoas = [];
let pessoaEditando = null;

// Calcular IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar IMC
function classificarIMC(imc) {
    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "abaixo" };
    } else if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    } else if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    } else {
        return { texto: "Obesidade", classe: "obesidade" };
    }
}

// Mostrar mensagens de erro
function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = false;
}

// Limpar formulário
function limparFormulario() {
    form.reset();
    pessoaEditando = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    erro.hidden = true;

    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalido");
    });
}

// Cadastrar ou editar pessoa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    erro.hidden = true;

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    // Validações
    if (!nome || !inputIdade.value || !inputAltura.value || !inputPeso.value) {
        mostrarErro("Preencha todos os campos!");
        return;
    }

    if (idade < 1 || idade > 120 || !Number.isInteger(idade)) {
        mostrarErro("Digite uma idade válida entre 1 e 120 anos!");
        return;
    }

    if (altura < 0.5 || altura > 2.5) {
        mostrarErro("Digite uma altura entre 0,5 e 2,5 metros!");
        return;
    }

    if (peso < 2 || peso > 500) {
        mostrarErro("Digite um peso entre 2 e 500 kg!");
        return;
    }

    const imc = calcularIMC(peso, altura);

    if (pessoaEditando !== null) {
        pessoas[pessoaEditando] = {
            nome,
            idade,
            altura,
            peso,
            imc
        };
    } else {
        pessoas.push({
            nome,
            idade,
            altura,
            peso,
            imc
        });
    }

    limparFormulario();
    listarPessoas();
});

// Listar pessoas na tabela
function listarPessoas() {
    tabela.innerHTML = "";

    if (pessoas.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="7" class="vazio">
                    Nenhuma pessoa cadastrada.
                </td>
            </tr>
        `;
        return;
    }

    pessoas.forEach((pessoa, index) => {
        const classificacao = classificarIMC(pessoa.imc);

        const linha = document.createElement("tr");

        if (pessoaEditando === index) {
            linha.classList.add("em-edicao");
        }

        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>
                <span class="selo ${classificacao.classe}">
                    ${classificacao.texto}
                </span>
            </td>
            <td class="acoes">
                <button type="button" onclick="editarPessoa(${index})">
                    Editar
                </button>
                <button type="button" class="remover"
                    onclick="removerPessoa(${index})">
                    Remover
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// Editar pessoa
function editarPessoa(index) {
    const pessoa = pessoas[index];

    pessoaEditando = index;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    listarPessoas();

    inputNome.focus();
}

// Remover pessoa
function removerPessoa(index) {
    if (confirm("Deseja realmente remover esta pessoa?")) {
        pessoas.splice(index, 1);

        if (pessoaEditando === index) {
            limparFormulario();
        } else if (pessoaEditando !== null && pessoaEditando > index) {
            pessoaEditando--;
        }

        listarPessoas();
    }
}

// Cancelar edição
btnCancelar.addEventListener("click", function() {
    limparFormulario();
    listarPessoas();
});

// Inicializar tabela
listarPessoas();
