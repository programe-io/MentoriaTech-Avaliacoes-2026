
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTOS HTML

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

    // ARMAZENAMENTO

    const CHAVE = "pessoas";

    function carregarPessoas() {
        try {
            const dados = localStorage.getItem(CHAVE);
            const lista = dados ? JSON.parse(dados) : [];

            return Array.isArray(lista) ? lista : [];
        } catch (e) {
            console.error("Erro ao carregar:", e);
            return [];
        }
    }

    let pessoas = carregarPessoas();

    let proximoId = pessoas.reduce(
        (maior, pessoa) => Math.max(maior, Number(pessoa.id) || 0),
        0
    ) + 1;

    // SALVAR NO NAVEGADOR

    function salvarDados() {
        try {
            localStorage.setItem(
                CHAVE,
                JSON.stringify(pessoas)
            );

            return true;

        } catch (e) {
            mostrarErro("Não foi possível salvar os dados no navegador.");
            return false;
        }
    }

    // CONVERTER NÚMEROS

    function converterNumero(valor) {
        return Number(
            String(valor)
                .trim()
                .replace(/\s/g, "")
                .replace(",", ".")
        );
    }

    // FORMATAR VALORES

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
            return {
                texto: "Abaixo do peso",
                classe: "selo"
            };
        }

        if (imc < 25) {
            return {
                texto: "Peso normal",
                classe: "selo normal"
            };
        }

        if (imc < 30) {
            return {
                texto: "Sobrepeso",
                classe: "selo sobrepeso"
            };
        }

        if (imc < 35) {
            return {
                texto: "Obesidade grau I",
                classe: "selo obesidade"
            };
        }

        if (imc < 40) {
            return {
                texto: "Obesidade grau II",
                classe: "selo obesidade"
            };
        }

        return {
            texto: "Obesidade grau III",
            classe: "selo obesidade"
        };
    }

    // MENSAGENS

    function mostrarErro(mensagem) {
        erro.textContent = mensagem;
        erro.hidden = false;
        sucesso.hidden = true;
    }

    function limparErro() {
        erro.hidden = true;
        erro.textContent = "";
    }

    function mostrarSucesso(mensagem) {
        sucesso.textContent = mensagem;
        sucesso.hidden = false;
        erro.hidden = true;
    }

    // VALIDAR DADOS

    function validarDados(nome, idade, altura, peso) {

        if (nome.length < 2) {
            return "Informe um nome com pelo menos duas letras.";
        }

        if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
            return "A idade deve ser um número inteiro entre 1 e 120.";
        }

        if (!Number.isFinite(altura) || altura < 0.5 || altura > 2.5) {
            return "Informe uma altura válida entre 0,5 e 2,5 metros.";
        }

        if (!Number.isFinite(peso) || peso < 2 || peso > 500) {
            return "Informe um peso válido entre 2 e 500 kg.";
        }

        return "";
    }

    // MOSTRAR RESULTADO

    function mostrarResultado(pessoa) {

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        if (pessoa.idade < 18) {
            resultado.innerHTML = `
                <strong>${escapar(pessoa.nome)}</strong><br>
                IMC calculado: <strong>${formatar(imc, 1)}</strong><br>
                <p>
                Para menores de 18 anos, a interpretação do IMC
                exige critérios específicos de idade e sexo.
                </p>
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

    // PROTEGER TEXTO INSERIDO

    function escapar(texto) {
        return String(texto).replace(/[&<>"']/g, function (caractere) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[caractere];
        });
    }

    // CRIAR LINHAS DA TABELA

    function criarLinha(pessoa) {

        const linha = document.createElement("tr");

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        const classificacao = pessoa.idade < 18
            ? {
                texto: "Avaliação específica",
                classe: "selo"
            }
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

        const celulaClassificacao = document.createElement("td");
        const selo = document.createElement("span");

        selo.className = classificacao.classe;
        selo.textContent = classificacao.texto;

        celulaClassificacao.appendChild(selo);
        linha.appendChild(celulaClassificacao);

        const celulaAcao = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "🗑️ Excluir";
        botao.className = "excluir";

        botao.addEventListener("click", function () {
            excluirPessoa(pessoa.id);
        });

        celulaAcao.appendChild(botao);
        linha.appendChild(celulaAcao);

        return linha;
    }

    // RENDERIZAR TABELA

    function render() {

        tabela.innerHTML = "";

        if (pessoas.length === 0) {

            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 8;
            celula.textContent = "Nenhum paciente cadastrado ainda.";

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

    // ADICIONAR PACIENTE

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

        return true;
    }

    // EXCLUIR PACIENTE

    function excluirPessoa(id) {

        const confirmar = confirm(
            "Deseja realmente excluir este paciente?"
        );

        if (!confirmar) return;

        const listaAnterior = pessoas;

        pessoas = pessoas.filter(function (pessoa) {
            return pessoa.id !== id;
        });

        if (!salvarDados()) {
            pessoas = listaAnterior;
            return;
        }

        render();

        mostrarSucesso("Paciente excluído com sucesso!");

    }

    // ENVIAR FORMULÁRIO

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        limparErro();

        const nome = nomeInput.value.trim();
        const idade = Number(idadeInput.value);
        const altura = converterNumero(alturaInput.value);
        const peso = converterNumero(pesoInput.value);

        const mensagem = validarDados(
            nome,
            idade,
            altura,
            peso
        );

        if (mensagem) {
            mostrarErro(mensagem);
            return;
        }

        const dados = {
            nome: nome,
            idade: idade,
            altura: altura,
            peso: peso
        };

        if (!adicionarPessoa(dados)) {
            return;
        }

        const pessoaSalva = pessoas[pessoas.length - 1];

        mostrarResultado(pessoaSalva);

        render();

        formulario.reset();

        mostrarSucesso("🌸 Paciente cadastrado e salvo com sucesso!");

        nomeInput.focus();

    });

    // CANCELAR FORMULÁRIO

    formulario.addEventListener("reset", function () {

        limparErro();
        sucesso.hidden = true;

    });

    // INICIALIZAÇÃO

    render();

    if (pessoas.length > 0) {
        mostrarResultado(pessoas[pessoas.length - 1]);
    }

});
