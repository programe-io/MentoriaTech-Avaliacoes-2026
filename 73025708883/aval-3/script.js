let contadorCodigo = 0;

function gerarCodigo() {
    return ++contadorCodigo;
}

let pessoas = [
    { id: gerarCodigo(), nome: "João", idade: 25, altura: 1.75, peso: 70 },
    { id: gerarCodigo(), nome: "Maria", idade: 30, altura: 1.65, peso: 60 }
];

const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("form-pessoa");
const erro = document.getElementById("erro");

function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function criarLinha(pessoa) {
    const tr = document.createElement("tr");
    tr.dataset.id = pessoa.id;
    tr.appendChild(criarCelula(pessoa.nome));
    tr.appendChild(criarCelula(pessoa.idade));
    tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
    tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));

    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    tr.appendChild(criarCelula(formatar(imc, 1)));

    const classificacao = classificarIMC(imc);
    const tdClassificacao = document.createElement("td");
    const selo = document.createElement("span");
    selo.classList.add("selo", classificacao.classe);
    selo.textContent = classificacao.texto;
    tdClassificacao.appendChild(selo);
    tr.appendChild(tdClassificacao);

    const tdAcoes = document.createElement("td");
    tdAcoes.classList.add("acoes");
    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.classList.add("remover");
    botaoRemover.textContent = "Remover";
    botaoRemover.addEventListener("click", function () {
        pessoas = pessoas.filter(function (item) {
            return item.id !== pessoa.id;
        });
        renderizarPessoas();
    });
    tdAcoes.appendChild(botaoRemover);
    tr.appendChild(tdAcoes);

    return tr;
}

function renderizarPessoas() {
    tabelaPessoas.innerHTML = "";

    if (pessoas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 7;
        td.classList.add("vazio");
        td.textContent = "Nenhuma pessoa cadastrada.";
        tr.appendChild(td);
        tabelaPessoas.appendChild(tr);
        return;
    }

    pessoas.forEach(function (pessoa) {
        tabelaPessoas.appendChild(criarLinha(pessoa));
    });
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
    if (imc < 25) return { texto: "Peso normal", classe: "normal" };
    if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
    if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
    if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
    return { texto: "Obesidade grau III", classe: "obesidade" };
}

function formatar(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

formPessoa.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("input-nome").value.trim();
    const idade = Number(document.getElementById("input-idade").value);
    const altura = Number(document.getElementById("input-altura").value);
    const peso = Number(document.getElementById("input-peso").value);

    if (!nome || !idade || !altura || !peso || !formPessoa.checkValidity()) {
        erro.textContent = "Preencha todos os campos com valores válidos para cadastrar a pessoa.";
        erro.hidden = false;
        return;
    }

    pessoas.push({
        id: gerarCodigo(),
        nome: nome,
        idade: idade,
        altura: altura,
        peso: peso
    });

    renderizarPessoas();
    formPessoa.reset();
    erro.hidden = true;
});

renderizarPessoas();

