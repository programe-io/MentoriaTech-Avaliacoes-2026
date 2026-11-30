
// Elementos da página
const formulario = document.getElementById("formulario");
const listaPessoas = document.getElementById("lista-pessoas");
const mensagem = document.getElementById("mensagem");
const vazio = document.getElementById("vazio");

// Carrega os dados salvos no navegador
let pessoas = JSON.parse(localStorage.getItem("pessoasIMC")) || [];

// Calcula e classifica o IMC
function calcularIMC(peso, altura) {

    const imc = peso / (altura * altura);

    let classificacao = "";
    let classe = "";

    if (imc < 18.5) {
        classificacao = "Baixo peso";
        classe = "baixo";
    } else if (imc < 25) {
        classificacao = "Peso normal";
        classe = "normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        classe = "sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade I";
        classe = "obesidade";
    } else if (imc < 40) {
        classificacao = "Obesidade II";
        classe = "obesidade";
    } else {
        classificacao = "Obesidade III";
        classe = "obesidade";
    }

    return {
        valor: imc.toFixed(1),
        classificacao,
        classe
    };
}

// Salva os dados no navegador
function salvarDados() {
    localStorage.setItem("pessoasIMC", JSON.stringify(pessoas));
}

// Exibe os registros na tabela
function mostrarPessoas() {

    listaPessoas.innerHTML = "";

    vazio.style.display = pessoas.length === 0 ? "block" : "none";

    pessoas.forEach((pessoa) => {

        const resultado = calcularIMC(
            pessoa.peso,
            pessoa.altura
        );

        const linha = document.createElement("tr");

        const valores = [
            pessoa.nome,
            pessoa.idade,
            `${pessoa.altura.toFixed(2).replace(".", ",")} m`,
            `${pessoa.peso.toFixed(1).replace(".", ",")} kg`,
            resultado.valor.replace(".", ",")
        ];

        valores.forEach((valor) => {
            const td = document.createElement("td");
            td.textContent = valor;
            linha.appendChild(td);
        });

        // Classificação do IMC
        const tdClassificacao = document.createElement("td");

        const badge = document.createElement("span");
        badge.className = `classificacao ${resultado.classe}`;
        badge.textContent = resultado.classificacao;

        tdClassificacao.appendChild(badge);
        linha.appendChild(tdClassificacao);

        // Botão de exclusão
        const tdAcoes = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.className = "btn-excluir";
        botaoExcluir.textContent = "×";
        botaoExcluir.title = "Excluir pessoa";
        botaoExcluir.setAttribute(
            "aria-label",
            `Excluir cadastro de ${pessoa.nome}`
        );

        botaoExcluir.addEventListener("click", () => {
            excluirPessoa(pessoa.id);
        });

        tdAcoes.appendChild(botaoExcluir);
        linha.appendChild(tdAcoes);

        listaPessoas.appendChild(linha);
    });
}

// Cadastra uma nova pessoa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (!nome || !Number.isInteger(idade) ||
        idade < 1 || idade > 120 ||
        !Number.isFinite(altura) || altura < 0.5 || altura > 2.8 ||
        !Number.isFinite(peso) || peso <= 0 || peso > 500) {

        mensagem.style.color = "#fb7185";
        mensagem.textContent = "Preencha todos os campos corretamente.";
        return;
    }

    const novaPessoa = {
        id: crypto.randomUUID(),
        nome,
        idade,
        altura,
        peso
    };

    pessoas.push(novaPessoa);

    salvarDados();
    mostrarPessoas();

    formulario.reset();

    mensagem.style.color = "#34d399";
    mensagem.textContent = "Pessoa cadastrada com sucesso!";

});

// Exclui uma pessoa
function excluirPessoa(id) {

    pessoas = pessoas.filter(pessoa => pessoa.id !== id);

    salvarDados();
    mostrarPessoas();

    mensagem.style.color = "#34d399";
    mensagem.textContent = "Cadastro excluído com sucesso!";
}

// Inicializa a tabela
mostrarPessoas();
