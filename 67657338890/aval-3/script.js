
// Lista de pessoas cadastradas
let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

// Contador de códigos
let contador = pessoas.length > 0
    ? Math.max(...pessoas.map(pessoa => pessoa.codigo)) + 1
    : 1;

// Elementos do HTML
const formulario = document.getElementById("formulario");
const tabela = document.getElementById("tabela-pessoas");

// Calcula o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classifica o IMC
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

// Formata números
function formatarNumero(numero) {
    return numero.toFixed(2).replace(".", ",");
}

// Salva os dados
function salvarPessoas() {
    localStorage.setItem("pessoas", JSON.stringify(pessoas));
}

// Mostra as pessoas na tabela
function renderizarTabela() {
    tabela.innerHTML = "";

    pessoas.forEach(function(pessoa) {
        const linha = document.createElement("tr");

        const valores = [
            pessoa.codigo,
            pessoa.nome,
            pessoa.idade,
            formatarNumero(pessoa.peso) + " kg",
            formatarNumero(pessoa.altura) + " m",
            formatarNumero(pessoa.imc),
            pessoa.classificacao
        ];

        valores.forEach(function(valor) {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        tabela.appendChild(linha);
    });
}

// Cadastra uma pessoa
function adicionarPessoa(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    // Validação
    if (
        nome === "" ||
        idade <= 0 ||
        peso <= 0 ||
        altura <= 0 ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura)
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Cálculo
    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    // Criação do paciente
    const pessoa = {
        codigo: contador,
        nome: nome,
        idade: idade,
        peso: peso,
        altura: altura,
        imc: imc,
        classificacao: classificacao
    };

    // Adiciona à lista
    pessoas.push(pessoa);

    contador++;

    // Salva e atualiza
    salvarPessoas();
    renderizarTabela();

    // Limpa o formulário
    formulario.reset();

    alert(
        "Cadastro realizado com sucesso!\n" +
        "IMC: " + formatarNumero(imc) +
        "\nClassificação: " + classificacao
    );
}

// Evento do formulário
formulario.addEventListener("submit", adicionarPessoa);

// Carrega os dados salvos
renderizarTabela();
