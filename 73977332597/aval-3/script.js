
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

let editando = null;

function salvar() {
    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

function classificar(imc) {
    if (imc < 18.5)
        return "Abaixo da faixa de referência";

    if (imc < 25)
        return "Faixa de referência";

    if (imc < 30)
        return "Acima da faixa de referência";

    if (imc < 35)
        return "Obesidade grau I";

    if (imc < 40)
        return "Obesidade grau II";

    return "Obesidade grau III";
}

function cadastrar() {
    let nome = document.getElementById("nome").value.trim();
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);
    let idade = Number(document.getElementById("idade").value);

    if (!nome || !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 || altura < 0.5 ||
        altura > 2.7 || idade < 2 ||
        idade > 120 || !Number.isInteger(idade)) {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    let imc = peso / (altura * altura);

    let paciente = {
        id: editando !== null
            ? pacientes[editando].id
            : Date.now(),
        nome,
        peso,
        altura,
        idade,
        imc
    };

    if (editando !== null) {
        pacientes[editando] = paciente;
        editando = null;
    } else {
        pacientes.push(paciente);
    }

    salvar();
    listar();
    limpar();

    let mensagem = idade < 20
        ? "É necessária avaliação por idade e sexo."
        : "Classificação: " + classificar(imc);

    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML =
        "<h3>Resultado do IMC</h3>" +
        "<p>Paciente: " + escapar(nome) + "</p>" +
        "<p>IMC: " + imc.toFixed(2) + "</p>" +
        "<p>" + mensagem + "</p>";
}

function listar() {
    let tabela = document.getElementById("lista");

    let pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    tabela.innerHTML = "";

    pacientes.forEach((p, index) => {
        if (!p.nome.toLowerCase().includes(pesquisa)) {
            return;
        }

        let classificacao = p.idade < 20
            ? "Avaliação por idade"
            : classificar(p.imc);

        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escapar(p.nome)}</td>
            <td>${p.peso} kg</td>
            <td>${p.altura} m</td>
            <td>${p.imc.toFixed(2)}</td>
            <td>${classificacao}</td>
            <td>
                <button class="editar"
                    onclick="editar(${index})">
                    Editar
                </button>

                <button class="apagar"
                    onclick="apagar(${index})">
                    Apagar
                </button>
            </td>
        `;

        tabela.appendChild(linha);
    });

    atualizarDashboard();
}

function editar(index) {
    let p = pacientes[index];

    document.getElementById("nome").value = p.nome;
    document.getElementById("peso").value = p.peso;
    document.getElementById("altura").value = p.altura;
    document.getElementById("idade").value = p.idade;

    editando = index;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function apagar(index) {
    if (confirm("Deseja realmente apagar este paciente?")) {
        pacientes.splice(index, 1);
        salvar();
        listar();

        document.getElementById("resultado").style.display = "none";
    }
}

function limpar() {
    document.getElementById("nome").value = "";
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("idade").value = "";
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function atualizarDashboard() {
    document.getElementById("total").innerText =
        pacientes.length;

    let ultimo = pacientes[pacientes.length - 1];

    document.getElementById("ultimo").innerText =
        ultimo ? ultimo.imc.toFixed(2) : "--";

    let adultos = pacientes.filter(p => p.idade >= 20);

    let media = adultos.length
        ? adultos.reduce((s, p) => s + p.imc, 0) / adultos.length
        : null;

    document.getElementById("media").innerText =
        media === null ? "--" : media.toFixed(2);
}

listar();
