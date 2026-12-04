
let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

const form = document.getElementById("formAnamnese");
const lista = document.getElementById("listaPacientes");
const pesquisa = document.getElementById("pesquisa");

// Salvar dados no navegador
function salvarDados() {
    localStorage.setItem("pacientes", JSON.stringify(pacientes));
}

// Obter valor dos campos
function valor(id) {
    return document.getElementById(id).value.trim();
}

// Obter valor dos campos de seleção Sim/Não
function valorRadio(nome) {
    return document.querySelector(
        `input[name="${nome}"]:checked`
    )?.value || "Não informado";
}

// Escapar textos para evitar inserção de HTML
function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

// Coletar dados do formulário
function coletarDados() {
    return {
        nome: valor("nome"),
        nascimento: valor("nascimento"),
        telefone: valor("telefone"),
        email: valor("email"),
        profissao: valor("profissao"),
        endereco: valor("endereco"),

        queixa: valor("queixa"),

        doenca: valorRadio("doenca"),
        historico: valor("historico"),

        cirurgia: valorRadio("cirurgia"),
        cirurgias: valor("cirurgias"),

        familia: valor("familia"),

        alergia: valorRadio("alergia"),
        alergias: valor("alergias"),

        medicamentos: valor("medicamentos"),

        atividade: valor("atividade"),
        sono: valor("sono"),
        alimentacao: valor("alimentacao"),
        tabaco: valor("tabaco"),
        alcool: valor("alcool"),

        observacoes: valor("observacoes")
    };
}

// Atualizar painel
function atualizarDashboard() {
    document.getElementById("totalPacientes").textContent =
        pacientes.length;

    document.getElementById("totalFichas").textContent =
        pacientes.length;
}

// Formatar data
function formatarData(data) {
    if (!data) return "Não informada";

    const partes = data.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Mostrar pacientes cadastrados
function renderizarPacientes(filtro = "") {
    lista.innerHTML = "";

    const filtrados = pacientes
        .map((paciente, indice) => ({ paciente, indice }))
        .filter(({ paciente }) =>
            paciente.nome.toLowerCase().includes(filtro.toLowerCase())
        );

    if (filtrados.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 4;
        celula.textContent = "Nenhum paciente encontrado.";
        celula.style.textAlign = "center";

        linha.appendChild(celula);
        lista.appendChild(linha);
    }

    filtrados.forEach(({ paciente, indice }) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escaparHTML(paciente.nome)}</td>
            <td>${formatarData(paciente.nascimento)}</td>
            <td>${escaparHTML(paciente.telefone || "-")}</td>
            <td>
                <button class="editar" data-acao="editar"
                    data-indice="${indice}">
                    Editar
                </button>

                <button class="excluir" data-acao="excluir"
                    data-indice="${indice}">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });

    atualizarDashboard();
}

// Cadastrar ou atualizar ficha
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = coletarDados();
    const indice = document.getElementById("indice").value;

    if (!paciente.nome || !paciente.nascimento) {
        alert("Preencha o nome e a data de nascimento.");
        return;
    }

    if (paciente.nascimento > new Date().toISOString().slice(0, 10)) {
        alert("A data de nascimento não pode ser futura.");
        return;
    }

    if (indice === "") {
        pacientes.push(paciente);
        alert("Ficha cadastrada com sucesso!");
    } else {
        pacientes[Number(indice)] = paciente;
        alert("Ficha atualizada com sucesso!");
    }

    salvarDados();
    limparFormulario();
    renderizarPacientes(pesquisa.value);
});

// Limpar formulário
function limparFormulario() {
    form.reset();

    document.getElementById("indice").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Nova Ficha de Anamnese";

    document.getElementById("btnSalvar").textContent =
        "Salvar Ficha";

    document.getElementById("btnCancelar").hidden = true;
}

// Editar ficha
function editarPaciente(indice) {
    const paciente = pacientes[indice];

    const campos = [
        "nome", "nascimento", "telefone", "email",
        "profissao", "endereco", "queixa",
        "historico", "cirurgias", "familia",
        "alergias", "medicamentos", "atividade",
        "sono", "alimentacao", "tabaco",
        "alcool", "observacoes"
    ];

    campos.forEach(campo => {
        document.getElementById(campo).value =
            paciente[campo] || "";
    });

    ["doenca", "cirurgia", "alergia"].forEach(nome => {
        const opcao = document.querySelector(
            `input[name="${nome}"][value="${paciente[nome]}"]`
        );

        if (opcao) opcao.checked = true;
    });

    document.getElementById("indice").value = indice;

    document.getElementById("tituloFormulario").textContent =
        "Editar Ficha de Anamnese";

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Excluir ficha
function excluirPaciente(indice) {
    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (confirmar) {
        pacientes.splice(indice, 1);

        salvarDados();
        renderizarPacientes(pesquisa.value);

        alert("Ficha excluída com sucesso!");

        if (document.getElementById("indice").value === String(indice)) {
            limparFormulario();
        }
    }
}

// Eventos dos botões da tabela
lista.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao]");

    if (!botao) return;

    const indice = Number(botao.dataset.indice);

    if (!Number.isInteger(indice) || !pacientes[indice]) return;

    if (botao.dataset.acao === "editar") {
        editarPaciente(indice);
    }

    if (botao.dataset.acao === "excluir") {
        excluirPaciente(indice);
    }
});

// Cancelar edição
document.getElementById("btnCancelar")
    .addEventListener("click", limparFormulario);

// Pesquisar pacientes
pesquisa.addEventListener("input", function() {
    renderizarPacientes(this.value);
});

// Imprimir ficha
document.getElementById("btnImprimir")
    .addEventListener("click", function() {

        if (!valor("nome")) {
            alert("Preencha ou selecione uma ficha antes de imprimir.");
            return;
        }

        window.print();
    });

// Inicializar sistema
renderizarPacientes();
