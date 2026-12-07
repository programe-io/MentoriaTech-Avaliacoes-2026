
let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

const form = document.getElementById("anamneseForm");

const campos = [
    "nome", "nascimento", "cpf", "telefone", "email",
    "profissao", "estadoCivil", "queixa", "tempoQueixa",
    "doenca", "doencas", "alergia", "quaisAlergias",
    "medicamento", "quaisMedicamentos", "cirurgias",
    "historicoFamiliar", "atividadeFisica", "sono",
    "alcool", "tabagismo", "observacoes", "conduta",
    "profissional"
];

// SALVAR NO NAVEGADOR
function salvarDados() {
    localStorage.setItem("pacientes", JSON.stringify(pacientes));
}

// CAPTURAR DADOS DO FORMULÁRIO
function obterDados() {
    const dados = {};

    campos.forEach(campo => {
        dados[campo] = document.getElementById(campo).value.trim();
    });

    return dados;
}

// CADASTRAR OU EDITAR
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const editando = document.getElementById("editando").value;

    const dados = obterDados();

    if (!dados.nome || !dados.nascimento) {
        alert("Preencha os dados obrigatórios!");
        return;
    }

    const paciente = {
        id: editando ? Number(editando) : Date.now(),
        ...dados
    };

    if (editando) {
        const indice = pacientes.findIndex(
            p => p.id === Number(editando)
        );

        if (indice === -1) return;

        pacientes[indice] = paciente;
    } else {
        pacientes.push(paciente);
    }

    salvarDados();
    atualizarSistema();
    cancelarEdicao();

    alert("Ficha de anamnese salva com sucesso!");
});

// LISTAR PACIENTES
function listarPacientes() {

    const lista = document.getElementById("listaPacientes");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    const filtrados = pacientes.filter(p =>
        p.nome.toLowerCase().includes(pesquisa) ||
        p.cpf.toLowerCase().includes(pesquisa)
    );

    if (filtrados.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5">Nenhum paciente encontrado.</td>
            </tr>
        `;
        return;
    }

    filtrados.forEach(p => {

        const nascimento = new Date(
            p.nascimento + "T00:00:00"
        ).toLocaleDateString("pt-BR");

        const tr = document.createElement("tr");

        const nome = document.createElement("td");
        nome.textContent = p.nome;

        const telefone = document.createElement("td");
        telefone.textContent = p.telefone || "-";

        const data = document.createElement("td");
        data.textContent = nascimento;

        const profissional = document.createElement("td");
        profissional.textContent = p.profissional || "-";

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn-editar";
        editar.onclick = () => editarPaciente(p.id);

        const imprimir = document.createElement("button");
        imprimir.textContent = "Imprimir";
        imprimir.className = "btn-imprimir";
        imprimir.onclick = () => imprimirFicha(p.id);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";
        excluir.onclick = () => excluirPaciente(p.id);

        acoes.append(editar, imprimir, excluir);

        tr.append(nome, telefone, data, profissional, acoes);

        lista.appendChild(tr);
    });
}

// EDITAR PACIENTE
function editarPaciente(id) {

    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) return;

    document.getElementById("editando").value = paciente.id;

    campos.forEach(campo => {
        document.getElementById(campo).value =
            paciente[campo] || "";
    });

    document.querySelector(".form-section h2").textContent =
        "Editar Ficha de Anamnese";

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// CANCELAR EDIÇÃO
function cancelarEdicao() {

    form.reset();

    document.getElementById("editando").value = "";

    document.querySelector(".form-section h2").textContent =
        "1. Identificação do Paciente";

    document.getElementById("btnSalvar").textContent =
        "Salvar Anamnese";

    document.getElementById("btnCancelar").hidden = true;
}

// EXCLUIR PACIENTE
function excluirPaciente(id) {

    if (!confirm("Deseja excluir esta ficha de anamnese?")) {
        return;
    }

    pacientes = pacientes.filter(p => p.id !== id);

    salvarDados();
    atualizarSistema();
}

// IMPRIMIR FICHA
function imprimirFicha(id) {

    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) return;

    cancelarEdicao();

    document.getElementById("editando").value = paciente.id;

    campos.forEach(campo => {
        document.getElementById(campo).value =
            paciente[campo] || "";
    });

    window.print();

    cancelarEdicao();
}

// ATUALIZAR INDICADORES
function atualizarDashboard() {

    document.getElementById("totalPacientes").textContent =
        pacientes.length;

    document.getElementById("totalFichas").textContent =
        pacientes.length;
}

// PESQUISAR
document.getElementById("pesquisa").addEventListener(
    "input", listarPacientes
);

// ATUALIZAR SISTEMA
function atualizarSistema() {
    atualizarDashboard();
    listarPacientes();
}

// INICIALIZAR
atualizarSistema();
