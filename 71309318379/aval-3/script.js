
const form = document.getElementById("formIMC");
const historico = document.getElementById("historico");
const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

let registros = [];
let editando = null;

function classificarIMC(imc) {
    if (imc < 18.5) {
        return { texto: "Abaixo do peso", classe: "abaixo" };
    }

    if (imc < 25) {
        return { texto: "Peso normal", classe: "normal" };
    }

    if (imc < 30) {
        return { texto: "Sobrepeso", classe: "sobrepeso" };
    }

    return { texto: "Obesidade", classe: "obesidade" };
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const peso = Number(document.getElementById("peso").value);
    const alturaCM = Number(document.getElementById("altura").value);
    const idade = Number(document.getElementById("idade").value);

    if (!nome || peso <= 0 || alturaCM < 50 || alturaCM > 250 ||
        idade < 1 || idade > 120) {
        erro.textContent = "Preencha os dados corretamente.";
        return;
    }

    const altura = alturaCM / 100;
    const imc = peso / (altura * altura);
    const classificacao = classificarIMC(imc);

    const pessoa = {
        nome,
        peso,
        alturaCM,
        idade,
        imc: imc.toFixed(1),
        classificacao: classificacao.texto,
        classe: classificacao.classe
    };

    if (editando !== null) {
        registros[editando] = pessoa;
        editando = null;
        document.getElementById("btnCalcular").textContent = "Calcular IMC";
    } else {
        registros.push(pessoa);
    }

    mostrarResultado(pessoa);
    renderizarHistorico();
    form.reset();
    erro.textContent = "";
});

function mostrarResultado(pessoa) {
    resultado.hidden = false;

    document.getElementById("valorIMC").textContent = pessoa.imc;

    const selo = document.getElementById("classificacao");
    selo.textContent = pessoa.classificacao;
    selo.className = "selo " + pessoa.classe;

    document.getElementById("mensagem").textContent =
        "Resultado de " + pessoa.nome + ".";
}

function renderizarHistorico() {
    historico.innerHTML = "";

    if (registros.length === 0) {
        historico.innerHTML = `
            <tr>
                <td colspan="7" class="vazio">
                    Nenhuma avaliação realizada.
                </td>
            </tr>`;
        return;
    }

    registros.forEach((pessoa, index) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escapar(pessoa.nome)}</td>
            <td>${pessoa.idade}</td>
            <td>${pessoa.peso} kg</td>
            <td>${pessoa.alturaCM} cm</td>
            <td>${pessoa.imc}</td>
            <td>
                <span class="selo ${pessoa.classe}">
                    ${pessoa.classificacao}
                </span>
            </td>
            <td class="acoes">
                <button onclick="editar(${index})">Editar</button>
                <button class="remover" onclick="remover(${index})">
                    Excluir
                </button>
            </td>
        `;

        historico.appendChild(linha);
    });
}

function escapar(texto) {
    return texto.replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function editar(index) {
    const pessoa = registros[index];

    document.getElementById("nome").value = pessoa.nome;
    document.getElementById("peso").value = pessoa.peso;
    document.getElementById("altura").value = pessoa.alturaCM;
    document.getElementById("idade").value = pessoa.idade;

    editando = index;
    document.getElementById("btnCalcular").textContent = "Salvar alteração";

    form.scrollIntoView({ behavior: "smooth" });
}

function remover(index) {
    registros.splice(index, 1);

    if (editando === index) {
        editando = null;
        form.reset();
        document.getElementById("btnCalcular").textContent = "Calcular IMC";
    }

    renderizarHistorico();
}

form.addEventListener("reset", function() {
    erro.textContent = "";
});
