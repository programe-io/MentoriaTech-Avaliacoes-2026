
// CHAVE DO LOCAL STORAGE
const chaveFichas = "fichas_anamnese";

// ESTADO DA APLICAÇÃO
let fichas = carregarFichas();

// ELEMENTOS HTML
const form = document.getElementById("formAnamnese");
const listaPacientes = document.getElementById("listaPacientes");
const busca = document.getElementById("busca");

const fichaId = document.getElementById("fichaId");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

// CARREGAR FICHAS
function carregarFichas() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(chaveFichas)
        );

        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

// SALVAR FICHAS
function salvarFichas() {
    localStorage.setItem(
        chaveFichas,
        JSON.stringify(fichas)
    );
}

// OBTER VALOR DE UM CAMPO
function valor(id) {
    return document.getElementById(id).value.trim();
}

// OBTER RESPOSTA DE UM GRUPO DE RÁDIO
function resposta(nome) {
    const selecionado = document.querySelector(
        `input[name="${nome}"]:checked`
    );

    return selecionado ? selecionado.value : "Não informado";
}

// COLETAR DADOS DO FORMULÁRIO
function coletarDados() {
    return {
        nome: valor("nome"),
        nascimento: valor("nascimento"),
        sexo: valor("sexo"),
        telefone: valor("telefone"),
        email: valor("email"),
        profissao: valor("profissao"),

        queixa: valor("queixa"),
        sintomas: valor("sintomas"),

        possuiDoenca: resposta("doenca"),
        historico: valor("historico"),

        possuiAlergia: resposta("alergia"),
        alergias: valor("alergias"),

        usaMedicamento: resposta("medicamento"),
        medicamentos: valor("medicamentos"),

        familia: valor("familia"),

        atividade: valor("atividade"),
        alimentacao: valor("alimentacao"),
        sono: valor("sono"),

        observacoes: valor("observacoes")
    };
}

// PREENCHER FORMULÁRIO PARA EDIÇÃO
function preencherFormulario(ficha) {
    const campos = [
        "nome", "nascimento", "sexo", "telefone",
        "email", "profissao", "queixa", "sintomas",
        "historico", "alergias", "medicamentos",
        "familia", "atividade", "alimentacao",
        "sono", "observacoes"
    ];

    campos.forEach(id => {
        document.getElementById(id).value = ficha[id] || "";
    });

    const grupos = [
        ["doenca", ficha.possuiDoenca],
        ["alergia", ficha.possuiAlergia],
        ["medicamento", ficha.usaMedicamento]
    ];

    grupos.forEach(([grupo, respostaAtual]) => {
        document.querySelectorAll(
            `input[name="${grupo}"]`
        ).forEach(input => {
            input.checked = input.value === respostaAtual;
        });
    });

    fichaId.value = ficha.id;

    btnSalvar.textContent = "Salvar alterações";
    btnCancelar.hidden = false;

    form.scrollIntoView({ behavior: "smooth" });
}

// CADASTRAR OU EDITAR FICHA
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = coletarDados();

    if (!dados.nome || !dados.nascimento) {
        alert("Preencha o nome e a data de nascimento.");
        return;
    }

    if (dados.nascimento > new Date().toLocaleDateString("en-CA")) {
        alert("A data de nascimento não pode ser futura.");
        return;
    }

    if (fichaId.value) {
        const ficha = fichas.find(
            item => item.id === Number(fichaId.value)
        );

        if (!ficha) {
            alert("Ficha não encontrada.");
            return;
        }

        Object.assign(ficha, dados);

        alert("Ficha atualizada com sucesso!");

    } else {
        const novaFicha = {
            id: Date.now(),
            ...dados,
            dataCadastro: new Date().toLocaleDateString("pt-BR")
        };

        fichas.push(novaFicha);

        alert("Ficha cadastrada com sucesso!");
    }

    salvarFichas();

    form.reset();
    fichaId.value = "";

    btnSalvar.textContent = "Salvar ficha";
    btnCancelar.hidden = true;

    render();
});

// CANCELAR EDIÇÃO
btnCancelar.addEventListener("click", function() {
    form.reset();

    fichaId.value = "";

    btnSalvar.textContent = "Salvar ficha";
    btnCancelar.hidden = true;
});

// EDITAR FICHA
function editarFicha(id) {
    const ficha = fichas.find(item => item.id === id);

    if (!ficha) return;

    preencherFormulario(ficha);
}

// EXCLUIR FICHA
function excluirFicha(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    fichas = fichas.filter(
        ficha => ficha.id !== id
    );

    salvarFichas();
    render();

    alert("Ficha excluída com sucesso!");
}

// VISUALIZAR FICHA
function visualizarFicha(id) {
    const ficha = fichas.find(item => item.id === id);

    if (!ficha) return;

    const detalhes = [
        `PACIENTE: ${ficha.nome}`,
        `Nascimento: ${ficha.nascimento}`,
        `Sexo: ${ficha.sexo}`,
        `Telefone: ${ficha.telefone}`,
        `E-mail: ${ficha.email}`,
        `Profissão: ${ficha.profissao}`,
        "",
        `QUEIXA PRINCIPAL: ${ficha.queixa}`,
        `Sintomas: ${ficha.sintomas}`,
        "",
        `Possui doença: ${ficha.possuiDoenca}`,
        `Histórico: ${ficha.historico}`,
        "",
        `Possui alergia: ${ficha.possuiAlergia}`,
        `Alergias: ${ficha.alergias}`,
        "",
        `Utiliza medicamentos: ${ficha.usaMedicamento}`,
        `Medicamentos: ${ficha.medicamentos}`,
        "",
        `Histórico familiar: ${ficha.familia}`,
        `Atividade física: ${ficha.atividade}`,
        `Alimentação: ${ficha.alimentacao}`,
        `Sono: ${ficha.sono}`,
        "",
        `Observações: ${ficha.observacoes}`,
        "",
        `Cadastro: ${ficha.dataCadastro}`
    ].join("\n");

    alert(detalhes);
}

// CRIAR BOTÃO
function criarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = texto;
    botao.className = `acao ${classe}`;
    botao.dataset.acao = acao;
    botao.dataset.id = id;

    return botao;
}

// CRIAR LINHA DA TABELA
function criarLinha(ficha) {
    const tr = document.createElement("tr");

    const dados = [
        ficha.id,
        ficha.nome,
        ficha.nascimento,
        ficha.telefone,
        ficha.dataCadastro
    ];

    dados.forEach(dado => {
        const td = document.createElement("td");
        td.textContent = dado || "Não informado";
        tr.appendChild(td);
    });

    const tdAcoes = document.createElement("td");
    const acoes = document.createElement("div");

    acoes.className = "acoes";

    acoes.appendChild(
        criarBotao("Ver", "visualizar", "visualizar", ficha.id)
    );

    acoes.appendChild(
        criarBotao("Editar", "editar", "editar", ficha.id)
    );

    acoes.appendChild(
        criarBotao("Excluir", "excluir", "excluir", ficha.id)
    );

    tdAcoes.appendChild(acoes);
    tr.appendChild(tdAcoes);

    return tr;
}

// ATUALIZAR CONTADORES
function atualizarResumo() {
    document.getElementById("totalPacientes")
        .textContent = fichas.length;

    document.getElementById("totalFichas")
        .textContent = fichas.length;
}

// RENDERIZAR PACIENTES
function render() {
    const termo = busca.value.trim().toLowerCase();

    const filtradas = fichas.filter(ficha =>
        ficha.nome.toLowerCase().includes(termo) ||
        ficha.telefone.toLowerCase().includes(termo) ||
        String(ficha.id).includes(termo)
    );

    listaPacientes.replaceChildren();

    if (filtradas.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 6;
        td.className = "vazio";
        td.textContent = "Nenhum paciente encontrado.";

        tr.appendChild(td);
        listaPacientes.appendChild(tr);

    } else {
        filtradas.forEach(ficha => {
            listaPacientes.appendChild(
                criarLinha(ficha)
            );
        });
    }

    atualizarResumo();
}

// EVENTOS DOS BOTÕES DA TABELA
listaPacientes.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "visualizar") {
        visualizarFicha(id);
    }

    if (acao === "editar") {
        editarFicha(id);
    }

    if (acao === "excluir") {
        excluirFicha(id);
    }
});

// PESQUISAR PACIENTES
busca.addEventListener("input", render);

// INICIAR SISTEMA
render();
