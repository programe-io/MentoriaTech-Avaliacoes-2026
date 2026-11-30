
function iniciarSistema() {

    // VARIÁVEIS

    let contadorCodigo = 0;
    let pessoas = [];

    const chavePessoas = "pessoas";

    // ELEMENTOS HTML

    const formPessoa = document.getElementById("form-pessoa");
    const tabelaPessoas = document.getElementById("tabela-pessoas");

    const inputNome = document.getElementById("nome");
    const inputIdade = document.getElementById("idade");
    const inputAltura = document.getElementById("altura");
    const inputPeso = document.getElementById("peso");

    const mensagemDeErro = document.getElementById("erro");

    // VERIFICAR ELEMENTOS

    if (!formPessoa || !tabelaPessoas ||
        !inputNome || !inputIdade ||
        !inputAltura || !inputPeso ||
        !mensagemDeErro) {

        console.error("Erro: elementos HTML não encontrados.");
        return;
    }


    // GERAR CÓDIGO

    function gerarCodigo() {
        contadorCodigo++;
        return contadorCodigo;
    }


    // CALCULAR IMC

    function calcularIMC(peso, altura) {
        return peso / (altura * altura);
    }


    // CLASSIFICAR IMC

    function classificarIMC(imc, idade) {

        if (idade < 20) {
            return "Avaliação por idade necessária";
        }

        if (imc < 18.5) {
            return "Abaixo do peso";
        }

        if (imc < 25) {
            return "Peso normal";
        }

        if (imc < 30) {
            return "Sobrepeso";
        }

        if (imc < 35) {
            return "Obesidade grau I";
        }

        if (imc < 40) {
            return "Obesidade grau II";
        }

        return "Obesidade grau III";
    }


    // FORMATAR VALORES

    function formatar(valor, casas) {

        return valor.toLocaleString("pt-BR", {
            minimumFractionDigits: casas,
            maximumFractionDigits: casas
        });

    }


    // CRIAR CÉLULA

    function criarCelula(conteudo) {

        const td = document.createElement("td");

        td.textContent = conteudo;

        return td;
    }


    // CRIAR LINHA

    function criarLinha(pessoa) {

        const linha = document.createElement("tr");

        const imc = calcularIMC(
            pessoa.peso,
            pessoa.altura
        );

        const classificacao = classificarIMC(
            imc,
            pessoa.idade
        );

        linha.dataset.id = pessoa.id;

        linha.appendChild(criarCelula(pessoa.nome));
        linha.appendChild(criarCelula(pessoa.idade));

        linha.appendChild(
            criarCelula(formatar(pessoa.altura, 2) + " m")
        );

        linha.appendChild(
            criarCelula(formatar(pessoa.peso, 1) + " kg")
        );

        linha.appendChild(
            criarCelula(formatar(imc, 1))
        );

        linha.appendChild(
            criarCelula(classificacao)
        );

        // BOTÃO EXCLUIR

        const tdAcoes = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");
        botaoExcluir.type = "button";

        botaoExcluir.addEventListener("click", function() {
            excluirPessoa(pessoa.id);
        });

        tdAcoes.appendChild(botaoExcluir);

        linha.appendChild(tdAcoes);

        return linha;
    }


    // RENDERIZAR TABELA

    function render() {

        tabelaPessoas.innerHTML = "";

        if (pessoas.length === 0) {

            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 7;
            celula.classList.add("vazio");

            celula.textContent =
                "Nenhum paciente cadastrado ainda.";

            linha.appendChild(celula);

            tabelaPessoas.appendChild(linha);

            return;
        }

        pessoas.forEach(function(pessoa) {

            tabelaPessoas.appendChild(
                criarLinha(pessoa)
            );

        });

    }


    // LER FORMULÁRIO

    function lerFormulario() {

        return {

            nome: inputNome.value.trim(),

            idade: Number(inputIdade.value),

            altura: Number(inputAltura.value),

            peso: Number(inputPeso.value)

        };

    }


    // VALIDAR DADOS

    function validarDados(dados) {

        if (dados.nome.length < 2) {
            return "Informe um nome com pelo menos duas letras.";
        }

        if (!Number.isInteger(dados.idade) ||
            dados.idade < 1 || dados.idade > 120) {

            return "A idade deve estar entre 1 e 120.";
        }

        if (!Number.isFinite(dados.altura) ||
            dados.altura < 0.5 || dados.altura > 2.5) {

            return "Informe uma altura válida.";
        }

        if (!Number.isFinite(dados.peso) ||
            dados.peso < 2 || dados.peso > 500) {

            return "Informe um peso válido.";
        }

        return "";
    }


    // MOSTRAR ERRO

    function mostrarErro(mensagem) {

        mensagemDeErro.textContent = mensagem;

        mensagemDeErro.hidden = false;

    }


    // LIMPAR ERRO

    function limparErro() {

        mensagemDeErro.textContent = "";

        mensagemDeErro.hidden = true;

    }


    // ADICIONAR PACIENTE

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


    // SALVAR DADOS

    function salvar() {

        try {

            localStorage.setItem(
                chavePessoas,
                JSON.stringify(pessoas)
            );

        } catch (erro) {

            console.error("Erro ao salvar:", erro);

        }

    }


    // CARREGAR PACIENTES

    function carregarPessoas() {

        try {

            const dados = localStorage.getItem(chavePessoas);

            if (!dados) {
                return [];
            }

            const lista = JSON.parse(dados);

            return Array.isArray(lista) ? lista : [];

        } catch (erro) {

            console.error("Erro ao carregar:", erro);

            return [];

        }

    }


    // EXCLUIR PACIENTE

    function excluirPessoa(id) {

        pessoas = pessoas.filter(function(pessoa) {

            return pessoa.id !== id;

        });

        salvar();

        render();

    }


    // CADASTRAR PACIENTE

    formPessoa.addEventListener("submit", function(event) {

        event.preventDefault();

        const dados = lerFormulario();

        const erro = validarDados(dados);

        if (erro !== "") {

            mostrarErro(erro);

            return;

        }

        limparErro();

        adicionarPessoa(dados);

        salvar();

        render();

        formPessoa.reset();

        inputNome.focus();

    });


    // CANCELAR CADASTRO

    formPessoa.addEventListener("reset", function() {

        limparErro();

    });


    // INICIALIZAR DADOS

    pessoas = carregarPessoas();

    pessoas.forEach(function(pessoa) {

        if (Number.isInteger(pessoa.id) &&
            pessoa.id > contadorCodigo) {

            contadorCodigo = pessoa.id;

        }

    });

    render();

}


// INICIAR QUANDO O HTML ESTIVER PRONTO

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", iniciarSistema);

} else {

    iniciarSistema();

}

