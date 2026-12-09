// ==========================================================
// CALCULADORA DE IMC
// ==========================================================

function iniciarAplicacao() {

    // ---------- Dados iniciais ----------

    let contadorCodigo = 0;
    const CHAVE_PESSOAS = "pessoas";
    let pessoas = [];

    // ---------- Referências do HTML ----------

    const formPessoa = document.getElementById("form-pessoa");
    const inputNome = document.getElementById("input-nome");
    const inputIdade = document.getElementById("input-idade");
    const inputAltura = document.getElementById("input-altura");
    const inputPeso = document.getElementById("input-peso");

    const tabelaPessoas = document.getElementById("tabela-pessoas");
    const mensagemDeErro = document.getElementById("erro");
    const btnCancelar = document.getElementById("btn-cancelar");

    // Verifica se os elementos existem

    if (
        !formPessoa ||
        !inputNome ||
        !inputIdade ||
        !inputAltura ||
        !inputPeso ||
        !tabelaPessoas ||
        !mensagemDeErro ||
        !btnCancelar
    ) {
        console.error("Erro: elementos HTML não encontrados.");
        return;
    }

    // ---------- Geração de código ----------

    function gerarCodigo() {
        contadorCodigo++;
        return contadorCodigo;
    }

    // ---------- Cálculo do IMC ----------

    function calcularIMC(peso, altura) {
        return peso / (altura * altura);
    }

    // ---------- Classificação do IMC ----------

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

        if (imc < 35) {
            return {
                texto: "Obesidade grau I",
                classe: "obesidade"
            };
        }

        if (imc < 40) {
            return {
                texto: "Obesidade grau II",
                classe: "obesidade"
            };
        }

        return {
            texto: "Obesidade grau III",
            classe: "obesidade"
        };
    }

    // ---------- Formatação ----------

    function formatar(valor, casas) {

        return valor.toLocaleString("pt-BR", {
            minimumFractionDigits: casas,
            maximumFractionDigits: casas
        });

    }

    // ---------- Criar célula ----------

    function criarCelula(conteudo) {

        const td = document.createElement("td");

        td.textContent = conteudo;

        return td;
    }

    // ---------- Criar linha ----------

    function criarLinha(pessoa) {

        const tr = document.createElement("tr");

        tr.dataset.id = pessoa.id;

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        const classificacao = classificarIMC(imc);

        tr.appendChild(criarCelula(pessoa.nome));

        tr.appendChild(criarCelula(pessoa.idade.toString()));

        tr.appendChild(
            criarCelula(formatar(pessoa.altura, 2) + " m")
        );

        tr.appendChild(
            criarCelula(formatar(pessoa.peso, 1) + " kg")
        );

        tr.appendChild(
            criarCelula(formatar(imc, 1))
        );

        // Coluna de classificação

        const tdClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.classList.add("selo", classificacao.classe);

        selo.textContent = classificacao.texto;

        tdClassificacao.appendChild(selo);

        tr.appendChild(tdClassificacao);

        // Coluna de ações

        const tdAcoes = document.createElement("td");

        tdAcoes.classList.add("acoes");

        const btnApagar = document.createElement("button");

        btnApagar.type = "button";
        btnApagar.classList.add("remover");
        btnApagar.textContent = "Apagar";
        btnApagar.dataset.acao = "remover";

        tdAcoes.appendChild(btnApagar);

        tr.appendChild(tdAcoes);

        return tr;
    }

    // ---------- Renderização ----------

    function render() {

        tabelaPessoas.innerHTML = "";

        if (pessoas.length === 0) {

            const tr = document.createElement("tr");

            const td = document.createElement("td");

            td.colSpan = 7;
            td.classList.add("vazio");

            td.textContent = "Nenhuma pessoa cadastrada ainda";

            tr.appendChild(td);

            tabelaPessoas.appendChild(tr);

            return;
        }

        pessoas.forEach(function(pessoa) {

            tabelaPessoas.appendChild(criarLinha(pessoa));

        });
    }

    // ---------- Ler formulário ----------

    function lerFormulario() {

        return {
            nome: inputNome.value.trim(),
            idade: Number(inputIdade.value),
            altura: Number(inputAltura.value),
            peso: Number(inputPeso.value)
        };
    }

    // ---------- Validar dados ----------

    function validarDados(dados) {

        if (dados.nome.length < 2) {
            return "Informe o nome com no mínimo duas letras.";
        }

        if (
            !Number.isInteger(dados.idade) ||
            dados.idade < 1 ||
            dados.idade > 120
        ) {
            return "A idade deve ser um número inteiro entre 1 e 120.";
        }

        if (
            !Number.isFinite(dados.altura) ||
            dados.altura < 0.5 ||
            dados.altura > 2.5
        ) {
            return "A altura deve estar entre 0,5 e 2,5 metros.";
        }

        if (
            !Number.isFinite(dados.peso) ||
            dados.peso < 2 ||
            dados.peso > 500
        ) {
            return "O peso deve estar entre 2 e 500 kg.";
        }

        return "";
    }

    // ---------- Mensagens de erro ----------

    function mostrarErro(mensagem) {

        mensagemDeErro.textContent = mensagem;

        mensagemDeErro.hidden = false;
    }

    function limparErro() {

        mensagemDeErro.textContent = "";

        mensagemDeErro.hidden = true;
    }

    // ---------- Adicionar pessoa ----------

    function adicionarPessoa(dados) {

        const pessoa = {
            id: gerarCodigo(),
            nome: dados.nome,
            idade: dados.idade,
            altura: dados.altura,
            peso: dados.peso
        };

        pessoas.push(pessoa);
    }

    // ---------- Salvar no localStorage ----------

    function salvar() {

        try {

            localStorage.setItem(
                CHAVE_PESSOAS,
                JSON.stringify(pessoas)
            );

            return true;

        } catch (erro) {

            console.error("Erro ao salvar:", erro);

            mostrarErro("Não foi possível salvar os dados.");

            return false;
        }
    }

    // ---------- Carregar pessoas ----------

    function carregarPessoas() {

        try {

            const dados = localStorage.getItem(CHAVE_PESSOAS);

            if (dados === null) {
                return [];
            }

            const lista = JSON.parse(dados);

            if (!Array.isArray(lista)) {
                return [];
            }

            return lista.filter(function(pessoa) {

                return (
                    pessoa &&
                    Number.isInteger(pessoa.id) &&
                    typeof pessoa.nome === "string" &&
                    Number.isInteger(pessoa.idade) &&
                    Number.isFinite(pessoa.altura) &&
                    Number.isFinite(pessoa.peso) &&
                    pessoa.altura > 0 &&
                    pessoa.peso > 0
                );

            });

        } catch (erro) {

            console.error("Erro ao carregar:", erro);

            return [];
        }
    }

    // ---------- Ajustar contador ----------

    function ajustarContadorCodigo() {

        let maior = 0;

        pessoas.forEach(function(pessoa) {

            if (pessoa.id > maior) {
                maior = pessoa.id;
            }

        });

        contadorCodigo = maior;
    }

    // ---------- Botão SALVAR ----------

    formPessoa.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const dados = lerFormulario();

        const erro = validarDados(dados);

        if (erro !== "") {

            mostrarErro(erro);

            return;
        }

        limparErro();

        adicionarPessoa(dados);

        const salvou = salvar();

        render();

        if (salvou) {

            formPessoa.reset();

            inputNome.focus();

        }

    });

    // ---------- Botão CANCELAR ----------

    btnCancelar.addEventListener("click", function() {

        formPessoa.reset();

        limparErro();

        inputNome.focus();

    });

    // ---------- Botão APAGAR ----------

    tabelaPessoas.addEventListener("click", function(evento) {

        const botao = evento.target.closest(
            "button[data-acao='remover']"
        );

        if (!botao) {
            return;
        }

        const linha = botao.closest("tr");

        const id = Number(linha.dataset.id);

        const confirmar = confirm(
            "Deseja realmente apagar este paciente?"
        );

        if (!confirmar) {
            return;
        }

        const listaAnterior = pessoas;

        pessoas = pessoas.filter(function(pessoa) {

            return pessoa.id !== id;

        });

        if (!salvar()) {

            pessoas = listaAnterior;

            render();

            return;
        }

        render();

    });

    // ---------- Inicialização ----------

    pessoas = carregarPessoas();

    ajustarContadorCodigo();

    render();

}

// Executa quando o HTML estiver disponível

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        iniciarAplicacao
    );

} else {

    iniciarAplicacao();

}
