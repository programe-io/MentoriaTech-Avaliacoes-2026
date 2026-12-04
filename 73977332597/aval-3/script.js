
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

let editando = null;
let ultimoIMC = localStorage.getItem("ultimoIMC") || "--";

// Salvar os pacientes no navegador
function salvar() {
    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

// Calcular IMC
function obterDados() {
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const sexo = document.getElementById("sexo").value;
    const peso = Number(document.getElementById("peso").value);
    const altura = Number(document.getElementById("altura").value);

    if (!nome || !sexo ||
        !Number.isInteger(idade) || idade < 2 || idade > 120 ||
        !Number.isFinite(peso) || peso <= 0 || peso > 500 ||
        !Number.isFinite(altura) || altura < 0.5 || altura > 2.7) {

        alert("Preencha todos os campos corretamente!");
        return null;
    }

    return {
        nome,
        idade,
        sexo,
        peso,
        altura,
        imc: peso / (altura * altura)
    };
}

// Classificação para adultos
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

// Exibir resultado do cálculo
function mostrarResultado(dados) {
    const resultado = document.getElementById("resultado");

    const classificacao = dados.idade < 20
        ? "Necessária avaliação por idade e sexo."
        : classificar(dados.imc);

    document.getElementById("resultadoNome").textContent =
        "Paciente: " + dados.nome;

    document.getElementById("resultadoValor").textContent =
        "IMC calculado: " + dados.imc.toFixed(2);

    document.getElementById("resultadoClassificacao").textContent =
        "Informação: " + classificacao;

    resultado.hidden = false;
}

// Botão CALCULAR IMC
function calcularIMC() {
    const dados = obterDados();

    if (!dados) return;

    mostrarResultado(dados);

    ultimoIMC = dados.imc.toFixed(2);

    localStorage.setItem("ultimoIMC", ultimoIMC);

    atualizarDashboard();
}

// Botão CADASTRAR PACIENTE
document.getElementById("formPaciente").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const dados = obterDados();

        if (!dados) return;

        if (editando !== null) {

            const paciente = pacientes.find(
                p => p.id === editando
            );

            if (!paciente) {
                cancelarEdicao();
                alert("Paciente não encontrado.");
                return;
            }

            Object.assign(paciente, dados);

            paciente.dataAtualizacao =
                new Date().toISOString();

        } else {

            pacientes.push({
                id: Date.now().toString() + Math.random(),
                ...dados,
                dataCadastro: new Date().toISOString()
            });

        }

        ultimoIMC = dados.imc.toFixed(2);

        localStorage.setItem("ultimoIMC", ultimoIMC);

        salvar();

        mostrarResultado(dados);

        cancelarEdicao(false);

        listar();

        alert("Paciente salvo com sucesso!");
    }
);

// Listar pacientes
function listar() {

    const tabela = document.getElementById("lista");
    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase().trim();

    tabela.innerHTML = "";

    const filtrados = pacientes.filter(p =>
        p.nome.toLowerCase().includes(pesquisa)
    );

    filtrados.forEach(p => {

        const classificacao = p.idade < 20
            ? "Avaliação por idade"
            : classificar(p.imc);

        const linha = document.createElement("tr");

        const valores = [
            p.nome,
            p.idade + " anos",
            p.peso + " kg",
            p.altura + " m",
            p.imc.toFixed(2),
            classificacao
        ];

        valores.forEach(valor => {
            const td = document.createElement("td");
            td.textContent = valor;
            linha.appendChild(td);
        });

        const acoes = document.createElement("td");

        const editarBtn = document.createElement("button");
        editarBtn.textContent = "Editar";
        editarBtn.className = "editar";
        editarBtn.onclick = () => editar(p.id);

        const apagarBtn = document.createElement("button");
        apagarBtn.textContent = "Apagar";
        apagarBtn.className = "apagar";
        apagarBtn.onclick = () => apagar(p.id);

        acoes.appendChild(editarBtn);
        acoes.appendChild(apagarBtn);

        linha.appendChild(acoes);

        tabela.appendChild(linha);
    });

    document.getElementById("mensagemVazia").hidden =
        filtrados.length > 0;

    atualizarDashboard();
}

// Editar paciente
function editar(id) {

    const p = pacientes.find(p => p.id === id);

    if (!p) return;

    document.getElementById("nome").value = p.nome;
    document.getElementById("idade").value = p.idade;
    document.getElementById("sexo").value = p.sexo;
    document.getElementById("peso").value = p.peso;
    document.getElementById("altura").value = p.altura;

    editando = id;

    document.getElementById("tituloFormulario").textContent =
        "Editar Paciente";

    document.getElementById("botaoSalvar").textContent =
        "Salvar alterações";

    document.getElementById("botaoCancelar").hidden = false;

    document.getElementById("resultado").hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Apagar paciente
function apagar(id) {

    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) return;

    const confirmar = confirm(
        "Deseja realmente apagar o paciente " +
        paciente.nome + "?"
    );

    if (!confirmar) return;

    pacientes = pacientes.filter(p => p.id !== id);

    if (editando === id) {
        cancelarEdicao();
    }

    salvar();
    listar();
}

// Cancelar edição
function cancelarEdicao(limparResultado = true) {

    editando = null;

    document.getElementById("formPaciente").reset();

    document.getElementById("tituloFormulario").textContent =
        "Cadastro de Paciente";

    document.getElementById("botaoSalvar").textContent =
        "+ Cadastrar paciente";

    document.getElementById("botaoCancelar").hidden = true;

    if (limparResultado) {
        document.getElementById("resultado").hidden = true;
    }
}

// Atualizar painel
function atualizarDashboard() {

    document.getElementById("total").textContent =
        pacientes.length;

    document.getElementById("ultimo").textContent =
        ultimoIMC;

    const adultos = pacientes.filter(p => p.idade >= 20);

    let media = "--";

    if (adultos.length > 0) {

        const soma = adultos.reduce(
            (total, p) => total + p.imc,
            0
        );

        media = (soma / adultos.length).toFixed(2);
    }

    document.getElementById("media").textContent = media;
}

// Exportar relatório CSV
function exportarCSV() {

    if (pacientes.length === 0) {
        alert("Não existem pacientes para exportar.");
        return;
    }

    const cabecalho = [
        "Nome",
        "Idade",
        "Sexo",
        "Peso",
        "Altura",
        "IMC",
        "Classificação"
    ];

    const linhas = pacientes.map(p => [
        p.nome,
        p.idade,
        p.sexo,
        p.peso,
        p.altura,
        p.imc.toFixed(2),
        p.idade < 20 ? "Avaliação por idade" : classificar(p.imc)
    ]);

    const conteudo = [cabecalho, ...linhas]
        .map(linha =>
            linha.map(valor =>
                '"' + String(valor).replace(/"/g, '""') + '"'
            ).join(";")
        )
        .join("\n");

    const arquivo = new Blob(
        ["\uFEFF" + conteudo],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");

    const url = URL.createObjectURL(arquivo);

    link.href = url;
    link.download = "relatorio-imc.csv";

    link.click();

    URL.revokeObjectURL(url);
}

// Inicializar o sistema
listar();
