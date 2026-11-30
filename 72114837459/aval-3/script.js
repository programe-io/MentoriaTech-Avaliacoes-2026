
/* =====================================
   CALCULADORA DE IMC
   JavaScript - 2026
===================================== */

// Selecionando os elementos HTML

const formulario = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tabela = document.getElementById("tabela-pessoas");

const erro = document.getElementById("erro");

const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

const tituloForm = document.getElementById("titulo-form");


// =====================================
// 1. ARMAZENAMENTO DOS DADOS
// =====================================

let pessoas = [];

try {
    pessoas = JSON.parse(
        localStorage.getItem("pessoasIMC")
    ) || [];
} catch {
    pessoas = [];
}

// Identifica se estamos editando alguém
let idEdicao = null;


// =====================================
// 2. SALVAR NO LOCALSTORAGE
// =====================================

function salvarDados() {

    localStorage.setItem(
        "pessoasIMC",
        JSON.stringify(pessoas)
    );

}


// =====================================
// 3. CALCULAR O IMC
// =====================================

function calcularIMC(peso, altura) {

    return peso / (altura * altura);

}


// =====================================
// 4. CLASSIFICAR O IMC
// =====================================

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
            texto: "Obesidade I",
            classe: "obesidade"
        };

    } else if (imc < 40) {

        return {
            texto: "Obesidade II",
            classe: "obesidade"
        };

    } else {

        return {
            texto: "Obesidade III",
            classe: "obesidade"
        };

    }

}


// =====================================
// 5. MOSTRAR MENSAGEM DE ERRO
// =====================================

function mostrarErro(mensagem) {

    erro.textContent = mensagem;
    erro.hidden = false;

}


// =====================================
// 6. REMOVER MENSAGEM DE ERRO
// =====================================

function removerErro() {

    erro.textContent = "";
    erro.hidden = true;

    document.querySelectorAll(".invalido").forEach(
        campo => campo.classList.remove("invalido")
    );

}


// =====================================
// 7. VALIDAR OS CAMPOS
// =====================================

function validarFormulario() {

    removerErro();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!nome) {

        inputNome.classList.add("invalido");
        mostrarErro("Digite o nome da pessoa.");
        inputNome.focus();

        return false;

    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {

        inputIdade.classList.add("invalido");
        mostrarErro("Informe uma idade entre 1 e 120 anos.");
        inputIdade.focus();

        return false;

    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {

        inputAltura.classList.add("invalido");
        mostrarErro("Informe uma altura entre 0,50 m e 2,50 m.");
        inputAltura.focus();

        return false;

    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {

        inputPeso.classList.add("invalido");
        mostrarErro("Informe um peso entre 2 kg e 500 kg.");
        inputPeso.focus();

        return false;

    }

    return true;

}


// =====================================
// 8. CADASTRAR OU ATUALIZAR PESSOA
// =====================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const pessoa = {

        id: idEdicao ?? crypto.randomUUID(),

        nome: inputNome.value.trim(),

        idade: Number(inputIdade.value),

        altura: Number(inputAltura.value),

        peso: Number(inputPeso.value)

    };


    if (idEdicao !== null) {

        // Atualizar cadastro existente

        pessoas = pessoas.map(item =>
            item.id === idEdicao ? pessoa : item
        );

    } else {

        // Novo cadastro

        pessoas.push(pessoa);

    }

    salvarDados();

    mostrarPessoas();

    limparFormulario();

});


// =====================================
// 9. MOSTRAR PESSOAS NA TABELA
// =====================================

function mostrarPessoas() {

    tabela.innerHTML = "";

    if (pessoas.length === 0) {

        const linha = document.createElement("tr");

        const coluna = document.createElement("td");

        coluna.colSpan = 7;

        coluna.className = "vazio";

        coluna.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(coluna);

        tabela.appendChild(linha);

        return;

    }


    pessoas.forEach(pessoa => {

        const imc = calcularIMC(
            pessoa.peso,
            pessoa.altura
        );

        const classificacao = classificarIMC(imc);


        // Criando a linha

        const linha = document.createElement("tr");

        if (pessoa.id === idEdicao) {

            linha.classList.add("em-edicao");

        }


        // Nome

        const tdNome = document.createElement("td");

        tdNome.textContent = pessoa.nome;


        // Idade

        const tdIdade = document.createElement("td");

        tdIdade.textContent = pessoa.idade;


        // Altura

        const tdAltura = document.createElement("td");

        tdAltura.textContent =
            pessoa.altura.toFixed(2).replace(".", ",") + " m";


        // Peso

        const tdPeso = document.createElement("td");

        tdPeso.textContent =
            pessoa.peso.toFixed(1).replace(".", ",") + " kg";


        // IMC

        const tdIMC = document.createElement("td");

        tdIMC.textContent = imc.toFixed(1).replace(".", ",");


        // Classificação

        const tdClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.className = "selo " + classificacao.classe;

        selo.textContent = classificacao.texto;

        tdClassificacao.appendChild(selo);


        // Ações

        const tdAcoes = document.createElement("td");

        tdAcoes.className = "acoes";


        // Botão editar

        const btnEditar = document.createElement("button");

        btnEditar.type = "button";

        btnEditar.textContent = "Editar";

        btnEditar.addEventListener("click", function() {

            editarPessoa(pessoa.id);

        });


        // Botão remover

        const btnRemover = document.createElement("button");

        btnRemover.type = "button";

        btnRemover.textContent = "Excluir";

        btnRemover.classList.add("remover");

        btnRemover.addEventListener("click", function() {

            excluirPessoa(pessoa.id);

        });


        // Adicionando os botões

        tdAcoes.appendChild(btnEditar);

        tdAcoes.appendChild(btnRemover);


        // Montando a linha

        linha.appendChild(tdNome);

        linha.appendChild(tdIdade);

        linha.appendChild(tdAltura);

        linha.appendChild(tdPeso);

        linha.appendChild(tdIMC);

        linha.appendChild(tdClassificacao);

        linha.appendChild(tdAcoes);


        // Adicionando na tabela

        tabela.appendChild(linha);

    });

}


// =====================================
// 10. EDITAR PESSOA
// =====================================

function editarPessoa(id) {

    const pessoa = pessoas.find(item => item.id === id);

    if (!pessoa) return;

    idEdicao = id;

    inputNome.value = pessoa.nome;

    inputIdade.value = pessoa.idade;

    inputAltura.value = pessoa.altura;

    inputPeso.value = pessoa.peso;


    // Alterando o formulário

    tituloForm.textContent = "Editar pessoa";

    btnSalvar.textContent = "Atualizar";

    btnCancelar.hidden = false;

    removerErro();

    mostrarPessoas();

    inputNome.focus();

}


// =====================================
// 11. EXCLUIR PESSOA
// =====================================

function excluirPessoa(id) {

    const confirmar = confirm(
        "Deseja realmente excluir esta pessoa?"
    );

    if (!confirmar) return;

    pessoas = pessoas.filter(
        pessoa => pessoa.id !== id
    );

    if (idEdicao === id) {

        limparFormulario();

    }

    salvarDados();

    mostrarPessoas();

}


// =====================================
// 12. LIMPAR FORMULÁRIO
// =====================================

function limparFormulario() {

    formulario.reset();

    idEdicao = null;

    tituloForm.textContent = "Nova pessoa";

    btnSalvar.textContent = "Salvar";

    btnCancelar.hidden = true;

    removerErro();

    mostrarPessoas();

}


// =====================================
// 13. BOTÃO CANCELAR
// =====================================

btnCancelar.addEventListener("click", function() {

    limparFormulario();

});


// =====================================
// 14. INICIALIZAR A APLICAÇÃO
// =====================================

mostrarPessoas();
