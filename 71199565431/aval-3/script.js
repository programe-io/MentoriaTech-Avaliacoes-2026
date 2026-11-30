
const form = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabela = document.getElementById("tabela-pessoas");
const erro = document.getElementById("erro");

const btnCancelar = document.getElementById("btn-cancelar");
const btnSalvar = document.getElementById("btn-salvar");
const tituloForm = document.getElementById("titulo-form");

let pessoas = [];
let editando = null;

// ---------- Calcular IMC ----------

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// ---------- Proteger texto ----------

function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, caractere => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caractere];
    });
}

// ---------- Limpar formulário ----------

function limparFormulario() {
    form.reset();

    editando = null;

    tituloForm.textContent = "Nova pessoa";
    btnSalvar.textContent = "Salvar";
    btnCancelar.hidden = true;

    limparErro();
}

// ---------- Mostrar erro ----------

function mostrarErro(mensagem, campo) {
    erro.textContent = mensagem;
    erro.hidden = false;

    if (campo) {
        campo.classList.add("invalido");
        campo.focus();
    }
}

// ---------- Limpar erros ----------

function limparErro() {
    erro.textContent = "";
    erro.hidden = true;

    document.querySelectorAll(".invalido").forEach(campo => {
        campo.classList.remove("invalido");
    });
}

// ---------- Validar formulário ----------

function validarFormulario() {
    limparErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (nome.length < 3) {
        mostrarErro("Digite um nome válido.", inputNome);
        return false;
    }

    if (!idade || idade < 1 || idade > 120) {
        mostrarErro("Digite uma idade válida.", inputIdade);
        return false;
    }

    if (!altura || altura < 0.5 || altura > 2.5) {
        mostrarErro("Digite uma altura válida.", inputAltura);
        return false;
    }

    if (!peso || peso < 2 || peso > 500) {
        mostrarErro("Digite um peso válido.", inputPeso);
        return false;
    }

    return true;
}

// ---------- Cadastrar ou atualizar ----------

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const pessoa = {
        nome: inputNome.value.trim(),
        idade: Number(inputIdade.value),
        altura: Number(inputAltura.value),
        peso: Number(inputPeso.value)
    };

    pessoa.imc = calcularIMC(pessoa.peso, pessoa.altura);

    if (editando !== null) {
        pessoas[editando] = pessoa;
    } else {
        pessoas.push(pessoa);
    }

    limparFormulario();
    renderizarTabela();
});

// ---------- Listar pessoas ----------

function renderizarTabela() {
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
        const linha = document.createElement("tr");

        if (editando === index) {
            linha.classList.add("em-edicao");
        }

        linha.innerHTML = `
            <td>${escaparHTML(pessoa.nome)}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>
                <span class="resultado">
                    Calculado
                </span>
            </td>
            <td class="acoes">
                <button type="button"
                    onclick="editarPessoa(${index})">
                    Editar
                </button>

                <button type="button"
                    class="remover"
                    onclick="removerPessoa(${index})">
                    Remover
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// ---------- Editar pessoa ----------

function editarPessoa(index) {
    const pessoa = pessoas[index];

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    editando = index;

    tituloForm.textContent = "Editar pessoa";
    btnSalvar.textContent = "Atualizar";
    btnCancelar.hidden = false;

    renderizarTabela();
    limparErro();

    inputNome.focus();
}

// ---------- Remover pessoa ----------

function removerPessoa(index) {
    pessoas.splice(index, 1);

    if (editando === index) {
        limparFormulario();
    } else if (editando !== null && editando > index) {
        editando--;
    }

    renderizarTabela();
}

// ---------- Cancelar edição ----------

btnCancelar.addEventListener("click", function() {
    limparFormulario();
    renderizarTabela();
});

// ---------- Inicializar ----------

renderizarTabela();
