
let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

let editando = null;

const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaPessoas");
const pesquisa = document.getElementById("pesquisa");
const botaoSalvar = document.getElementById("botaoSalvar");

// Salvar dados no navegador
function salvarDados() {
    localStorage.setItem("pessoas", JSON.stringify(pessoas));
}

// Calcular o IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Classificar o resultado
function classificarIMC(imc, idade) {

    if (idade < 18) {
        return "Avaliação por idade";
    }

    if (imc < 18.5) {
        return "Abaixo da referência";
    } else if (imc < 25) {
        return "Faixa de referência";
    } else if (imc < 30) {
        return "Acima da referência";
    } else {
        return "IMC elevado";
    }
}

// Cadastrar ou editar pessoa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const altura = Number(document.getElementById("altura").value);
    const peso = Number(document.getElementById("peso").value);

    if (!nome || idade <= 0 || altura <= 0 || peso <= 0 ||
        !Number.isFinite(altura) || !Number.isFinite(peso)) {
        alert("Preencha os campos com valores válidos!");
        return;
    }

    const pessoa = {
        nome,
        idade,
        altura,
        peso
    };

    if (editando !== null) {

        pessoas[editando] = pessoa;
        editando = null;

        botaoSalvar.textContent = "Salvar";

        alert("Cadastro atualizado!");

    } else {

        pessoas.push(pessoa);

        alert("Pessoa cadastrada com sucesso!");
    }

    salvarDados();
    mostrarPessoas();

    formulario.reset();
});

// Listar pessoas
function mostrarPessoas() {

    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtradas = pessoas.filter(p =>
        p.nome.toLowerCase().includes(termo)
    );

    if (filtradas.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="7" class="vazio">
                    Nenhuma pessoa cadastrada.
                </td>
            </tr>
        `;
    }

    filtradas.forEach(pessoa => {

        const indice = pessoas.indexOf(pessoa);

        const imc = calcularIMC(pessoa.peso, pessoa.altura);

        const classificacao = classificarIMC(imc, pessoa.idade);

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escapar(pessoa.nome)}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.altura.toFixed(2)} m</td>
            <td>${pessoa.peso.toFixed(1)} kg</td>
            <td>${imc.toFixed(1)}</td>

            <td>
                <span class="status">
                    ${classificacao}
                </span>
            </td>

            <td>
                <div class="acoes">
                    <button class="editar"
                        data-acao="editar"
                        data-indice="${indice}">
                        Editar
                    </button>

                    <button class="excluir"
                        data-acao="excluir"
                        data-indice="${indice}">
                        Excluir
                    </button>
                </div>
            </td>
        `;

        lista.appendChild(linha);
    });

    document.getElementById("total").textContent =
        `Total de pessoas: ${pessoas.length}`;
}

// Proteger os textos inseridos na tabela
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// Editar e excluir cadastros
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const indice = Number(botao.dataset.indice);
    const acao = botao.dataset.acao;

    if (acao === "editar") {

        const pessoa = pessoas[indice];

        document.getElementById("nome").value = pessoa.nome;
        document.getElementById("idade").value = pessoa.idade;
        document.getElementById("altura").value = pessoa.altura;
        document.getElementById("peso").value = pessoa.peso;

        editando = indice;

        botaoSalvar.textContent = "Atualizar";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else if (acao === "excluir") {

        if (confirm("Deseja excluir este cadastro?")) {

            pessoas.splice(indice, 1);

            salvarDados();
            mostrarPessoas();

            alert("Cadastro excluído!");
        }
    }
});

// Pesquisar pessoas
pesquisa.addEventListener("input", mostrarPessoas);

// Carregar os cadastros ao abrir a página
mostrarPessoas();
