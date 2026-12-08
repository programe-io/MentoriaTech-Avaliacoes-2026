
/* ==========================================================
   Calculadora de IMC - JavaScript
   ========================================================== */

const formulario = document.querySelector("form");
const campoNome = document.querySelector("#nome");
const campoPeso = document.querySelector("#peso");
const campoAltura = document.querySelector("#altura");
const campoIdade = document.querySelector("#idade");
const tabela = document.querySelector("tbody");
const erro = document.querySelector("#erro");

let pessoas = [];
let indiceEdicao = null;

// ---------- Classificação ----------

function classificarIMC(imc) {
    if (imc < 18.5) {
        return { nome: "Abaixo do peso", classe: "abaixo" };
    }

    if (imc < 25) {
        return { nome: "Faixa de referência", classe: "normal" };
    }

    if (imc < 30) {
        return { nome: "Sobrepeso", classe: "sobrepeso" };
    }

    return { nome: "Obesidade", classe: "obesidade" };
}

// ---------- Calcular IMC ----------

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// ---------- Limpar formulário ----------

function limparFormulario() {
    formulario.reset();
    indiceEdicao = null;
    erro.textContent = "";

    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalido");
    });
}

// ---------- Mostrar registros ----------

function renderizarTabela() {
    tabela.innerHTML = "";

    if (pessoas.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="6" class="vazio">
                    Nenhum registro cadastrado.
                </td>
            </tr>
        `;
        return;
    }

    pessoas.forEach((pessoa, indice) => {
        const classificacao = classificarIMC(pessoa.imc);

        const linha = document.createElement("tr");

        if (indiceEdicao === indice) {
            linha.classList.add("em-edicao");
        }

        linha.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.imc.toFixed(2)}</td>
            <td>
                <span class="selo ${classificacao.classe}">
                    ${classificacao.nome}
                </span>
            </td>
            <td class="acoes">
                <button type="button" onclick="editarPessoa(${indice})">
                    Editar
                </button>

                <button type="button" class="remover"
                    onclick="removerPessoa(${indice})">
                    Remover
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// ---------- Validar dados ----------

function validarDados(nome, idade, peso, altura) {
    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalido");
    });

    if (!nome || !idade || !peso || !altura) {
        erro.textContent = "Preencha todos os campos.";
        return false;
    }

    if (idade <= 0 || idade > 120) {
        erro.textContent = "Informe uma idade válida.";
        campoIdade.classList.add("invalido");
        return false;
    }

    if (peso <= 0 || altura <= 0) {
        erro.textContent = "Peso e altura devem ser positivos.";
        return false;
    }

    if (peso > 500 || altura > 3) {
        erro.textContent = "Confira os valores informados.";
        return false;
    }

    return true;
}

// ---------- Cadastrar ou atualizar ----------

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const peso = Number(campoPeso.value);
    const altura = Number(campoAltura.value);

    if (!validarDados(nome, idade, peso, altura)) {
        return;
    }

    const imc = calcularIMC(peso, altura);

    const pessoa = {
        nome,
        idade,
        peso,
        altura,
        imc
    };

    if (indiceEdicao !== null) {
        pessoas[indiceEdicao] = pessoa;
    } else {
        pessoas.push(pessoa);
    }

    limparFormulario();
    renderizarTabela();
});

// ---------- Editar ----------

function editarPessoa(indice) {
    const pessoa = pessoas[indice];

    campoNome.value = pessoa.nome;
    campoIdade.value = pessoa.idade;
    campoPeso.value = pessoa.peso;
    campoAltura.value = pessoa.altura;

    indiceEdicao = indice;

    erro.textContent = "Editando registro...";
    renderizarTabela();
}

// ---------- Remover ----------

function removerPessoa(indice) {
    pessoas.splice(indice, 1);

    if (indiceEdicao === indice) {
        limparFormulario();
    } else if (indiceEdicao !== null && indiceEdicao > indice) {
        indiceEdicao--;
    }

    renderizarTabela();
}

// ---------- Botão cancelar ----------

const botaoCancelar = document.querySelector(".secundario");

if (botaoCancelar) {
    botaoCancelar.addEventListener("click", limparFormulario);
}

// ---------- Inicialização ----------

renderizarTabela();
