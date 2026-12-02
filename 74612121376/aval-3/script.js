
/* ==========================================================
   Calculadora de IMC
   ========================================================== */

// ---------- Elementos do HTML ----------

const form = document.getElementById("form-pessoa");

const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");

const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

const tabelaPessoas = document.getElementById("tabela-pessoas");
const mensagemErro = document.getElementById("erro");

// ---------- Estado da aplicação ----------

let pessoas = [];
let proximoId = 1;
let idEmEdicao = null;


// ==========================================================
// 1. Cálculo do IMC
// ==========================================================

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}


// ==========================================================
// 2. Classificação do IMC
// ==========================================================

function classificarIMC(imc) {

    if (imc < 18.5) {
        return {
            texto: "Abaixo do peso",
            classe: "abaixo"
        };
    }

    if (imc < 25) {
        return {
            texto: "Peso normal",
            classe: "normal"
        };
    }

    if (imc < 30) {
        return {
            texto: "Sobrepeso",
            classe: "sobrepeso"
        };
    }

    return {
        texto: "Obesidade",
        classe: "obesidade"
    };
}


// ==========================================================
// 3. Formatação de números
// ==========================================================

function formatarNumero(valor, casas = 1) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}


// ==========================================================
// 4. Validação dos campos
// ==========================================================

function validarFormulario() {

    limparErros();

    const nome = inputNome.value.trim();
    const idade = inputIdade.valueAsNumber;
    const altura = inputAltura.valueAsNumber;
    const peso = inputPeso.valueAsNumber;

    if (!nome) {
        mostrarErro("Informe o nome da pessoa.", inputNome);
        return null;
    }

    if (nome.length > 50) {
        mostrarErro("O nome deve ter no máximo 50 caracteres.", inputNome);
        return null;
    }

    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
        mostrarErro("Informe uma idade entre 1 e 120 anos.", inputIdade);
        return null;
    }

    if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
        mostrarErro("A altura deve estar entre 0,50 m e 2,50 m.", inputAltura);
        return null;
    }

    if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
        mostrarErro("O peso deve estar entre 2 kg e 500 kg.", inputPeso);
        return null;
    }

    if (
        inputAltura.validity.stepMismatch ||
        inputPeso.validity.stepMismatch
    ) {
        mostrarErro(
            "Confira as casas decimais da altura e do peso.",
            inputAltura.validity.stepMismatch ? inputAltura : inputPeso
        );
        return null;
    }

    return {
        nome,
        idade,
        altura,
        peso
    };
}


// ==========================================================
// 5. Exibição de erros
// ==========================================================

function mostrarErro(mensagem, campo) {

    mensagemErro.textContent = mensagem;
    mensagemErro.hidden = false;

    campo.classList.add("invalido");
    campo.focus();
}


function limparErros() {

    mensagemErro.textContent = "";
    mensagemErro.hidden = true;

    const campos = [
        inputNome,
        inputIdade,
        inputAltura,
        inputPeso
    ];

    campos.forEach(campo => {
        campo.classList.remove("invalido");
    });
}


// ==========================================================
// 6. Cadastro e edição de pessoas
// ==========================================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const dados = validarFormulario();

    if (!dados) {
        return;
    }

    const imc = calcularIMC(dados.peso, dados.altura);

    const classificacao = classificarIMC(imc);

    const pessoa = {
        ...dados,
        imc,
        classificacao
    };

    if (idEmEdicao !== null) {

        // Atualiza uma pessoa existente

        const indice = pessoas.findIndex(
            pessoa => pessoa.id === idEmEdicao
        );

        if (indice !== -1) {
            pessoas[indice] = {
                ...pessoa,
                id: idEmEdicao
            };
        }

    } else {

        // Cadastra uma nova pessoa

        pessoa.id = proximoId++;

        pessoas.push(pessoa);
    }

    renderizarTabela();
    limparFormulario();
});


// ==========================================================
// 7. Renderização da tabela
// ==========================================================

function renderizarTabela() {

    tabelaPessoas.replaceChildren();

    if (pessoas.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 7;
        celula.className = "vazio";
        celula.textContent = "Nenhuma pessoa cadastrada.";

        linha.appendChild(celula);
        tabelaPessoas.appendChild(linha);

        return;
    }

    pessoas.forEach(pessoa => {

        const linha = document.createElement("tr");

        // Destaca a pessoa em edição

        if (pessoa.id === idEmEdicao) {
            linha.classList.add("em-edicao");
        }

        // Nome

        adicionarCelula(linha, pessoa.nome);

        // Idade

        adicionarCelula(linha, pessoa.idade);

        // Altura

        adicionarCelula(
            linha,
            formatarNumero(pessoa.altura, 2) + " m"
        );

        // Peso

        adicionarCelula(
            linha,
            formatarNumero(pessoa.peso, 1) + " kg"
        );

        // IMC

        adicionarCelula(
            linha,
            formatarNumero(pessoa.imc, 1)
        );

        // Classificação

        const celulaClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.className = `selo ${pessoa.classificacao.classe}`;
        selo.textContent = pessoa.classificacao.texto;

        celulaClassificacao.appendChild(selo);
        linha.appendChild(celulaClassificacao);

        // Botões de ação

        const celulaAcoes = document.createElement("td");

        celulaAcoes.className = "acoes";

        const btnEditar = document.createElement("button");

        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.dataset.acao = "editar";
        btnEditar.dataset.id = pessoa.id;

        const btnRemover = document.createElement("button");

        btnRemover.type = "button";
        btnRemover.textContent = "Excluir";
        btnRemover.className = "remover";
        btnRemover.dataset.acao = "remover";
        btnRemover.dataset.id = pessoa.id;

        celulaAcoes.appendChild(btnEditar);
        celulaAcoes.appendChild(btnRemover);

        linha.appendChild(celulaAcoes);

        tabelaPessoas.appendChild(linha);
    });
}


// ==========================================================
// 8. Função auxiliar para criar células
// ==========================================================

function adicionarCelula(linha, conteudo) {

    const celula = document.createElement("td");

    celula.textContent = conteudo;

    linha.appendChild(celula);
}


// ==========================================================
// 9. Edição de pessoas
// ==========================================================

function editarPessoa(id) {

    const pessoa = pessoas.find(
        pessoa => pessoa.id === id
    );

    if (!pessoa) {
        return;
    }

    idEmEdicao = id;

    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;

    tituloForm.textContent = "Editar pessoa";

    btnSalvar.textContent = "Atualizar";

    btnCancelar.hidden = false;

    limparErros();

    renderizarTabela();

    inputNome.focus();

    // Leva o formulário ao campo de edição

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ==========================================================
// 10. Remoção de pessoas
// ==========================================================

function removerPessoa(id) {

    const pessoa = pessoas.find(
        pessoa => pessoa.id === id
    );

    if (!pessoa) {
        return;
    }

    const confirmar = window.confirm(
        `Deseja realmente excluir ${pessoa.nome}?`
    );

    if (!confirmar) {
        return;
    }

    pessoas = pessoas.filter(
        pessoa => pessoa.id !== id
    );

    // Se a pessoa removida estava sendo editada,
    // encerra o modo de edição.

    if (idEmEdicao === id) {
        limparFormulario();
    }

    renderizarTabela();
}


// ==========================================================
// 11. Eventos dos botões da tabela
// ==========================================================

tabelaPessoas.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-acao]");

    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.id);

    if (!Number.isInteger(id)) {
        return;
    }

    const acao = botao.dataset.acao;

    if (acao === "editar") {
        editarPessoa(id);
    }

    if (acao === "remover") {
        removerPessoa(id);
    }
});


// ==========================================================
// 12. Cancelamento da edição
// ==========================================================

btnCancelar.addEventListener("click", function() {

    limparFormulario();

});


// ==========================================================
// 13. Limpeza do formulário
// ==========================================================

function limparFormulario() {

    form.reset();

    idEmEdicao = null;

    tituloForm.textContent = "Nova pessoa";

    btnSalvar.textContent = "Salvar";

    btnCancelar.hidden = true;

    limparErros();

    renderizarTabela();
}


// ==========================================================
// 14. Limpeza automática dos erros
// ==========================================================

[
    inputNome,
    inputIdade,
    inputAltura,
    inputPeso
].forEach(campo => {

    campo.addEventListener("input", function() {

        campo.classList.remove("invalido");

        mensagemErro.hidden = true;
        mensagemErro.textContent = "";

    });

});


// ==========================================================
// 15. Inicialização da aplicação
// ==========================================================

renderizarTabela();
