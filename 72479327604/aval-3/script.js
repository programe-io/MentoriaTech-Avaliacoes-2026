
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

const form = document.getElementById("formAnamnese");
const lista = document.getElementById("listaPacientes");
const pesquisa = document.getElementById("pesquisa");

// Salvar pacientes no navegador
function salvarDados() {
    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

// Cadastrar paciente
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        id: Date.now(),

        nome: document.getElementById("nome").value.trim(),
        nascimento: document.getElementById("nascimento").value,
        sexo: document.getElementById("sexo").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        profissao: document.getElementById("profissao").value,

        doenca: document.getElementById("doenca").value,
        qualDoenca: document.getElementById("qualDoenca").value,
        alergia: document.getElementById("alergia").value,
        qualAlergia: document.getElementById("qualAlergia").value,
        medicamento: document.getElementById("medicamento").value,
        qualMedicamento: document.getElementById("qualMedicamento").value,
        cirurgia: document.getElementById("cirurgia").value,
        qualCirurgia: document.getElementById("qualCirurgia").value,

        peso: document.getElementById("peso").value,
        altura: document.getElementById("altura").value,
        pressao: document.getElementById("pressao").value,
        temperatura: document.getElementById("temperatura").value,
        sintomas: document.getElementById("sintomas").value,

        atividade: document.getElementById("atividade").value,
        fuma: document.getElementById("fuma").value,
        alcool: document.getElementById("alcool").value,

        observacoes: document.getElementById("observacoes").value,
        profissional: document.getElementById("profissional").value
    };

    pacientes.push(paciente);

    salvarDados();
    atualizarTela();

    form.reset();

    alert("Ficha de anamnese cadastrada com sucesso!");
});

// Exibir pacientes
function atualizarTela() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = pacientes.filter(paciente =>
        paciente.nome.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {
        lista.textContent = "Nenhum paciente encontrado.";
    }

    filtrados.forEach(paciente => {
        const card = document.createElement("div");
        card.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        const informacoes = [
            "Nascimento: " + formatarData(paciente.nascimento),
            "Sexo: " + paciente.sexo,
            "Telefone: " + paciente.telefone,
            "Doença: " + paciente.doenca,
            "Alergias: " + paciente.alergia,
            "Medicamentos: " + paciente.medicamento,
            "Cirurgia: " + paciente.cirurgia,
            "Peso: " + (paciente.peso || "Não informado") + " kg",
            "Altura: " + (paciente.altura || "Não informada") + " m",
            "Pressão: " + (paciente.pressao || "Não informada"),
            "Sintomas: " + (paciente.sintomas || "Não informado"),
            "Profissional: " + paciente.profissional
        ];

        card.appendChild(titulo);

        informacoes.forEach(texto => {
            const paragrafo = document.createElement("p");
            paragrafo.textContent = texto;
            card.appendChild(paragrafo);
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir Ficha";
        btnExcluir.className = "excluir";
        btnExcluir.onclick = () => excluirPaciente(paciente.id);

        const btnImprimir = document.createElement("button");
        btnImprimir.textContent = "Imprimir Ficha";
        btnImprimir.className = "imprimir";
        btnImprimir.onclick = () => imprimirFicha(paciente.id);

        card.append(btnExcluir, btnImprimir);

        lista.appendChild(card);
    });
}

// Formatar data
function formatarData(data) {
    if (!data) return "Não informada";

    return new Date(data + "T00:00:00").toLocaleDateString("pt-BR");
}

// Excluir paciente
function excluirPaciente(id) {
    if (confirm("Deseja realmente excluir esta ficha?")) {
        pacientes = pacientes.filter(
            paciente => paciente.id !== id
        );

        salvarDados();
        atualizarTela();

        alert("Ficha excluída!");
    }
}

// Imprimir ficha
function imprimirFicha(id) {
    const paciente = pacientes.find(p => p.id === id);

    const janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de janelas para imprimir.");
        return;
    }

    const campos = [
        ["Nome", paciente.nome],
        ["Nascimento", formatarData(paciente.nascimento)],
        ["Sexo", paciente.sexo],
        ["Telefone", paciente.telefone],
        ["Endereço", paciente.endereco],
        ["Profissão", paciente.profissao],
        ["Possui doença?", paciente.doenca],
        ["Qual doença?", paciente.qualDoenca],
        ["Possui alergia?", paciente.alergia],
        ["Qual alergia?", paciente.qualAlergia],
        ["Utiliza medicamentos?", paciente.medicamento],
        ["Quais medicamentos?", paciente.qualMedicamento],
        ["Já realizou cirurgia?", paciente.cirurgia],
        ["Qual cirurgia?", paciente.qualCirurgia],
        ["Peso", paciente.peso + " kg"],
        ["Altura", paciente.altura + " m"],
        ["Pressão arterial", paciente.pressao],
        ["Temperatura", paciente.temperatura + " °C"],
        ["Sintomas", paciente.sintomas],
        ["Atividade física", paciente.atividade],
        ["Fuma?", paciente.fuma],
        ["Consome álcool?", paciente.alcool],
        ["Observações", paciente.observacoes],
        ["Profissional responsável", paciente.profissional]
    ];

    const linhas = campos.map(([nome, valor]) => `
        <tr>
            <th>${nome}</th>
            <td>${escaparHTML(valor || "Não informado")}</td>
        </tr>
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
                    padding: 25px;
                }
                h1 {
                    text-align: center;
                    color: #176b67;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th, td {
                    border: 1px solid #ccc;
                    padding: 10px;
                    text-align: left;
                }
                th {
                    width: 35%;
                    background: #eef3f7;
                }
            </style>
        </head>
        <body>
            <h1>Ficha de Anamnese</h1>
            <table>${linhas}</table>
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

// Proteger texto inserido na impressão
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// Pesquisar pacientes
pesquisa.addEventListener("input", atualizarTela);

// Iniciar sistema
atualizarTela();
