
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

let editando = null;

const form = document.getElementById("formAnamnese");

// SALVAR NO NAVEGADOR

function salvarDados() {
    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

// CAPTURAR DADOS

function capturarDados() {
    return {
        nome: document.getElementById("nome").value.trim(),
        nascimento: document.getElementById("nascimento").value,
        cpf: document.getElementById("cpf").value.trim(),
        telefone: document.getElementById("telefone").value.trim(),
        email: document.getElementById("email").value.trim(),
        profissao: document.getElementById("profissao").value.trim(),

        doencas: document.getElementById("doencas").value,
        alergias: document.getElementById("alergias").value,
        medicamentos: document.getElementById("medicamentos").value,
        cirurgias: document.getElementById("cirurgias").value,

        historicoFamiliar:
            document.getElementById("historicoFamiliar").value,

        atividade: document.getElementById("atividade").value,
        alimentacao: document.getElementById("alimentacao").value,
        sono: document.getElementById("sono").value,
        agua: document.getElementById("agua").value,

        queixa: document.getElementById("queixa").value,
        observacoes: document.getElementById("observacoes").value
    };
}

// CADASTRAR OU EDITAR

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = capturarDados();

    if (!dados.nome || !dados.nascimento) {
        alert("Preencha os dados obrigatórios!");
        return;
    }

    if (editando !== null) {
        pacientes[editando] = dados;
        editando = null;

        document.getElementById("btnSalvar").textContent =
            "Salvar Ficha";
    } else {
        pacientes.push(dados);
    }

    salvarDados();

    form.reset();

    atualizarTela();

    alert("Ficha salva com sucesso!");
});

// NOVA FICHA

function novaFicha() {
    editando = null;
    form.reset();

    document.getElementById("btnSalvar").textContent =
        "Salvar Ficha";

    document.getElementById("nome").focus();
}

// EDITAR PACIENTE

function editarPaciente(index) {
    const paciente = pacientes[index];

    Object.keys(paciente).forEach(chave => {
        const campo = document.getElementById(chave);

        if (campo) {
            campo.value = paciente[chave] || "";
        }
    });

    editando = index;

    document.getElementById("btnSalvar").textContent =
        "Atualizar Ficha";

    document.getElementById("nome").scrollIntoView({
        behavior: "smooth"
    });
}

// EXCLUIR PACIENTE

function excluirPaciente(index) {
    if (confirm("Deseja excluir esta ficha?")) {
        pacientes.splice(index, 1);

        salvarDados();
        atualizarTela();
    }
}

// IMPRIMIR FICHA

function imprimirPaciente(index) {
    const paciente = pacientes[index];

    const janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de janelas para imprimir.");
        return;
    }

    const campos = [
        ["Nome", paciente.nome],
        ["Nascimento", paciente.nascimento],
        ["CPF", paciente.cpf],
        ["Telefone", paciente.telefone],
        ["E-mail", paciente.email],
        ["Profissão", paciente.profissao],
        ["Doenças", paciente.doencas],
        ["Alergias", paciente.alergias],
        ["Medicamentos", paciente.medicamentos],
        ["Cirurgias", paciente.cirurgias],
        ["Histórico Familiar", paciente.historicoFamiliar],
        ["Atividade Física", paciente.atividade],
        ["Alimentação", paciente.alimentacao],
        ["Sono", paciente.sono],
        ["Consumo de Água", paciente.agua],
        ["Queixa Principal", paciente.queixa],
        ["Observações", paciente.observacoes]
    ];

    const conteudo = campos.map(([titulo, valor]) => `
        <div class="campo">
            <strong>${titulo}:</strong>
            <p>${escaparHTML(valor || "Não informado").replace(/\n/g, "<br>")}</p>
        </div>
    `).join("");

    janela.document.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Ficha de Anamnese</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 30px;
                    color: #222;
                }

                h1 {
                    color: #075985;
                    text-align: center;
                }

                .campo {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                p {
                    white-space: normal;
                }

                @media print {
                    body { padding: 10px; }
                }
            </style>
        </head>
        <body>
            <h1>Ficha de Anamnese</h1>
            <p>Data de emissão: ${new Date().toLocaleDateString("pt-BR")}</p>
            ${conteudo}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    janela.document.close();
}

// PROTEÇÃO DE TEXTO NA IMPRESSÃO

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// ATUALIZAR TABELA

function atualizarTela() {
    const lista = document.getElementById("listaPacientes");

    lista.innerHTML = "";

    pacientes.forEach((paciente, index) => {
        lista.innerHTML += `
            <tr>
                <td>${escaparHTML(paciente.nome)}</td>

                <td>${escaparHTML(paciente.telefone || "-")}</td>

                <td>${escaparHTML(paciente.nascimento || "-")}</td>

                <td>
                    <div class="acoes">
                        <button class="editar"
                            onclick="editarPaciente(${index})">
                            Editar
                        </button>

                        <button class="imprimir"
                            onclick="imprimirPaciente(${index})">
                            Imprimir
                        </button>

                        <button class="excluir"
                            onclick="excluirPaciente(${index})">
                            Excluir
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalPacientes").textContent =
        pacientes.length;

    document.getElementById("totalFichas").textContent =
        pacientes.length;
}

// PESQUISAR PACIENTES

document.getElementById("pesquisa").addEventListener(
    "input",
    function() {
        const pesquisa = this.value.toLowerCase();

        document.querySelectorAll("#listaPacientes tr")
            .forEach(linha => {
                linha.style.display =
                    linha.textContent.toLowerCase().includes(pesquisa)
                    ? ""
                    : "none";
            });
    }
);

// INICIAR SISTEMA

atualizarTela();
