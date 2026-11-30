
const form = document.getElementById("formIMC");

const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");

const resultado = document.getElementById("resultado");
const listaRegistros = document.getElementById("listaRegistros");

const totalPessoas = document.getElementById("totalPessoas");
const ultimoIMC = document.getElementById("ultimoIMC");

// Recuperar os dados salvos no navegador
let registros = JSON.parse(
    localStorage.getItem("registrosIMC") || "[]"
);

// Salvar os registros
function salvarDados() {
    localStorage.setItem(
        "registrosIMC",
        JSON.stringify(registros)
    );
}

// Cadastrar pessoa e calcular IMC
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = nomeInput.value.trim();
    const idade = Number(idadeInput.value);
    const peso = Number(pesoInput.value);
    const altura = Number(alturaInput.value);

    if (!nome || idade <= 0 || idade > 120 ||
        peso <= 0 || altura <= 0 || altura > 2.5 ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura)) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Fórmula do IMC: peso / altura²
    const imc = peso / (altura * altura);

    const novoRegistro = {
        id: Date.now() + Math.random(),
        nome: nome,
        idade: idade,
        peso: peso,
        altura: altura,
        imc: imc,
        data: new Date().toLocaleDateString("pt-BR")
    };

    registros.push(novoRegistro);

    salvarDados();

    mostrarResultado(novoRegistro);

    atualizarTabela();

    form.reset();
});

// Mostrar resultado do cálculo
function mostrarResultado(pessoa) {

    resultado.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Cadastro realizado com sucesso!";

    const nome = document.createElement("p");
    nome.textContent = "Nome: " + pessoa.nome;

    const valor = document.createElement("p");
    valor.innerHTML = "<strong>IMC:</strong> " +
        pessoa.imc.toFixed(2);

    const aviso = document.createElement("p");

    if (pessoa.idade < 18) {
        aviso.textContent =
            "Para menores de 18 anos, a interpretação do IMC " +
            "depende da idade e do sexo. Procure orientação profissional.";
    } else {
        aviso.textContent =
            "O IMC é um indicador geral e não representa, sozinho, " +
            "uma avaliação completa da saúde.";
    }

    resultado.append(titulo, nome, valor, aviso);
}

// Atualizar a tabela de registros
function atualizarTabela() {

    listaRegistros.innerHTML = "";

    registros.forEach(function(pessoa) {

        const linha = document.createElement("tr");

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.peso.toFixed(1) + " kg",
            pessoa.altura.toFixed(2) + " m",
            pessoa.imc.toFixed(2),
            pessoa.data
        ];

        dados.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaAcao = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("btn-excluir");

        botaoExcluir.addEventListener("click", function() {
            excluirRegistro(pessoa.id);
        });

        colunaAcao.appendChild(botaoExcluir);
        linha.appendChild(colunaAcao);

        listaRegistros.appendChild(linha);
    });

    atualizarResumo();
}

// Excluir registro
function excluirRegistro(id) {

    const confirmar = confirm(
        "Deseja realmente excluir este registro?"
    );

    if (!confirmar) {
        return;
    }

    registros = registros.filter(function(pessoa) {
        return pessoa.id !== id;
    });

    salvarDados();
    atualizarTabela();
    resultado.textContent = "Registro excluído.";
}

// Atualizar os indicadores
function atualizarResumo() {

    totalPessoas.textContent = registros.length;

    if (registros.length > 0) {

        const ultimo = registros[registros.length - 1];

        ultimoIMC.textContent = ultimo.imc.toFixed(2);

    } else {

        ultimoIMC.textContent = "--";
    }
}

// Carregar os registros quando abrir o sistema
atualizarTabela();
