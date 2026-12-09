
document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-pessoa");
    const nomeInput = document.getElementById("nome");
    const idadeInput = document.getElementById("idade");
    const alturaInput = document.getElementById("altura");
    const pesoInput = document.getElementById("peso");

    const tabela = document.getElementById("tabela-pessoas");
    const resultado = document.getElementById("resultado");
    const erro = document.getElementById("erro");
    const sucesso = document.getElementById("sucesso");
    const contador = document.getElementById("contador");

    const CHAVE = "ficha_anamnese_masculina";

    let pessoas = carregarPessoas();

    let proximoId = pessoas.reduce(function (maior, pessoa) {
        return Math.max(maior, Number(pessoa.id) || 0);
    }, 0) + 1;

    // CARREGAR CADASTROS

    function carregarPessoas() {

        try {

            const dados = localStorage.getItem(CHAVE);

            if (!dados) return [];

            const lista = JSON.parse(dados);

            if (!Array.isArray(lista)) return [];

            return lista.filter(function (p) {
                return p &&
                    Number.isInteger(Number(p.id)) &&
                    typeof p.nome === "string" &&
                    Number.isFinite(Number(p.idade)) &&
                    Number.isFinite(Number(p.altura)) &&
                    Number.isFinite(Number(p.peso));
            });

        } catch (e) {

            console.error("Erro ao carregar:", e);

            return [];

        }

    }

    // SALVAR CADASTROS

    function salvarDados() {

        try {

            localStorage.setItem(
                CHAVE,
                JSON.stringify(pessoas)
            );

            return true;

        } catch (e) {

            mostrarErro("Não foi possível salvar no navegador.");

            return false;

        }

    }

    // CONVERTER NÚMEROS

    function numero(valor) {

        return Number(
            String(valor).trim().replace(",", ".")
        );

    }

    // FORMATAR NÚMEROS

    function formatar(valor, casas = 2) {

        return Number(valor).toLocaleString("pt-BR", {
            minimumFractionDigits: casas,
            maximumFractionDigits: casas
        });

    }

    // CALCULAR IMC

    function calcularIMC(peso, altura) {

        return peso / (altura * altura);

    }

    // CLASSIFICAR IMC ADULTO

    function classificarIMC(imc) {

        if (imc < 18.5) {
            return { texto: "Abaixo do peso", classe: "selo" };
        }

        if (imc < 25) {
            return { texto: "Peso normal", classe: "selo normal" };
        }

        if (imc < 30) {
            return { texto: "Sobrepeso", classe: "selo sobrepeso" };
        }

        if (imc < 35) {
            return { texto: "Obesidade grau I", classe: "selo obesidade" };
        }

        if (imc < 40) {
            return { texto: "Obesidade grau II", classe: "selo obesidade" };
        }

        return { texto: "Obesidade grau III", classe: "selo obesidade" };

    }

    // MENSAGENS

    function mostrarErro(mensagem) {

        erro.textContent = mensagem;
        erro.hidden = false;
        sucesso.hidden = true;

    }

    function mostrarSucesso(mensagem) {

        sucesso.textContent = mensagem;
        sucesso.hidden = false;
        erro.hidden = true;

    }

    function limparMensagens() {

        erro.hidden = true;
        sucesso.hidden = true;

    }

    // VALIDAR CADASTRO

    function validar(nome, idade, altura, peso) {

        if (nome.length < 2) {
            return "Informe um nome válido.";
        }

        if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
            return "Informe uma idade entre 1 e 120 anos.";
        }

        if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
            return "Informe uma altura válida entre 0,5 e 2,5 metros.";
        }

        if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
            return "Informe um peso válido.";
        }

        return "";

    }

    // RESULTADO DO IMC

    function mostrarResultado(pessoa) {

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        if (pessoa.idade < 18) {

            resultado.innerHTML = `
                <strong>${escapar(pessoa.nome)}</strong><br>
                IMC calculado: <strong>${formatar(imc, 1)}</strong><br>
                <p>A interpretação do IMC para menores de 18 anos exige critérios específicos de idade e sexo.</p>
            `;

            return;

        }

        const classificacao = classificarIMC(imc);

        resultado.innerHTML = `
            <strong>${escapar(pessoa.nome)}</strong><br>
            Idade: ${pessoa.idade} anos<br>
            Altura: ${formatar(pessoa.altura)} m<br>
            Peso: ${formatar(pessoa.peso, 1)} kg<br><br>
            IMC: <strong>${formatar(imc, 1)}</strong><br>
            Classificação:
            <span class="${classificacao.classe}">
                ${classificacao.texto}
            </span>
        `;

    }

    // PROTEGER TEXTO

    function escapar(texto) {

        return String(texto).replace(/[&<>"']/g, function (c) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[c];

        });

    }

    // CRIAR LINHA DA TABELA

    function criarLinha(pessoa) {

        const linha = document.createElement("tr");

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        const classificacao = pessoa.idade < 18
            ? { texto: "Avaliação específica", classe: "selo" }
            : classificarIMC(imc);

        const valores = [
            pessoa.id,
            pessoa.nome,
            pessoa.idade + " anos",
            formatar(pessoa.altura) + " m",
            formatar(pessoa.peso, 1) + " kg",
            formatar(imc, 1)
        ];

        valores.forEach(function (valor) {

            const celula = document.createElement("td");

            celula.textContent = valor;

            linha.appendChild(celula);

        });

        const tdClassificacao = document.createElement("td");

        const selo = document.createElement("span");

        selo.className = classificacao.classe;
        selo.textContent = classificacao.texto;

        tdClassificacao.appendChild(selo);

        linha.appendChild(tdClassificacao);

        const tdAcao = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.type = "button";
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "🗑️ Excluir";

        botaoExcluir.addEventListener("click", function () {

            excluirPessoa(pessoa.id);

        });

        tdAcao.appendChild(botaoExcluir);

        linha.appendChild(tdAcao);

        return linha;

    }

    // ATUALIZAR TABELA

    function renderizar() {

        tabela.innerHTML = "";

        if (pessoas.length === 0) {

            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 8;
            celula.textContent = "Nenhum paciente cadastrado.";

            linha.appendChild(celula);
            tabela.appendChild(linha);

        } else {

            pessoas.forEach(function (pessoa) {

                tabela.appendChild(criarLinha(pessoa));

            });

        }

        contador.textContent =
            "Total de pacientes: " + pessoas.length;

    }

    // CADASTRAR PACIENTE

    function adicionarPessoa(dados) {

        const pessoa = {
            id: proximoId,
            nome: dados.nome,
            idade: dados.idade,
            altura: dados.altura,
            peso: dados.peso
        };

        pessoas.push(pessoa);

        if (!salvarDados()) {

            pessoas.pop();

            return false;

        }

        proximoId++;

        return pessoa;

    }

    // EXCLUIR PACIENTE

    function excluirPessoa(id) {

        if (!confirm("Deseja realmente excluir este paciente?")) {
            return;
        }

        const anterior = pessoas;

        pessoas = pessoas.filter(function (pessoa) {
            return pessoa.id !== id;
        });

        if (!salvarDados()) {

            pessoas = anterior;

            return;

        }

        renderizar();

        mostrarSucesso("Paciente excluído com sucesso!");

    }

    // ENVIAR FORMULÁRIO

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        limparMensagens();

        const dados = {

            nome: nomeInput.value.trim(),

            idade: Number(idadeInput.value),

            altura: numero(alturaInput.value),

            peso: numero(pesoInput.value)

        };

        const mensagem = validar(
            dados.nome,
            dados.idade,
            dados.altura,
            dados.peso
        );

        if (mensagem) {

            mostrarErro(mensagem);

            return;

        }

        const pessoa = adicionarPessoa(dados);

        if (!pessoa) return;

        mostrarResultado(pessoa);

        renderizar();

        formulario.reset();

        mostrarSucesso("Paciente cadastrado e salvo com sucesso!");

        nomeInput.focus();

    });

    // LIMPAR FORMULÁRIO

    formulario.addEventListener("reset", function () {

        limparMensagens();

    });

    // INICIAR SISTEMA

    renderizar();

    if (pessoas.length > 0) {

        mostrarResultado(pessoas[pessoas.length - 1]);

    }

    console.log("Sistema de Anamnese iniciado!");

});
