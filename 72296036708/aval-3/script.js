
let pessoas = JSON.parse(localStorage.getItem("pessoasIMC")) || [];

const formulario = document.getElementById("formIMC");
const lista = document.getElementById("listaPessoas");
const mensagem = document.getElementById("mensagemVazia");

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return ["Abaixo do peso", "atencao"];
    if (imc < 25) return ["Peso normal", "normal"];
    if (imc < 30) return ["Sobrepeso", "atencao"];
    if (imc < 35) return ["Obesidade I", "obesidade"];
    if (imc < 40) return ["Obesidade II", "obesidade"];
    return ["Obesidade III", "obesidade"];
}

function salvarDados() {
    localStorage.setItem("pessoasIMC", JSON.stringify(pessoas));
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (!nome || idade <= 0 || altura <= 0 || peso <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const pessoa = {
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso,
        imc: calcularIMC(peso, altura)
    };

    pessoas.push(pessoa);

    salvarDados();
    mostrarPessoas();

    formulario.reset();

    alert("Cadastro realizado com sucesso!");
});

function mostrarPessoas() {
    lista.innerHTML = "";

    mensagem.style.display = pessoas.length === 0 ? "block" : "none";

    pessoas.forEach(function(pessoa, indice) {
        const linha = document.createElement("tr");

        const classificacao = classificarIMC(pessoa.imc);

        const dados = [
            pessoa.nome,
            pessoa.idade,
            pessoa.altura.toFixed(2),
            pessoa.peso.toFixed(1),
            pessoa.imc.toFixed(2)
        ];

        dados.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaClassificacao = document.createElement("td");
        colunaClassificacao.textContent = classificacao[0];
        colunaClassificacao.className = classificacao[1];
        linha.appendChild(colunaClassificacao);

        const colunaAcao = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "Excluir";
        botao.className = "btn-excluir";

        botao.addEventListener("click", function() {
            pessoas.splice(indice, 1);
            salvarDados();
            mostrarPessoas();
        });

        colunaAcao.appendChild(botao);
        linha.appendChild(colunaAcao);

        lista.appendChild(linha);
    });
}

mostrarPessoas();
