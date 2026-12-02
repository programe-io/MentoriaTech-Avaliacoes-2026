
let pacientes = JSON.parse(
    localStorage.getItem("pacientes")
) || [];

const formulario = document.getElementById("formAnamnese");

// Salvar ficha
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const campos = [
        "nome", "nascimento", "cpf", "telefone",
        "email", "profissao", "sexo", "endereco",
        "alergia", "descricaoAlergia",
        "doenca", "descricaoDoenca",
        "medicamento", "descricaoMedicamento",
        "cirurgia", "descricaoCirurgia",
        "historicoFamiliar", "descricaoFamiliar",
        "atividade", "fuma", "alcool", "alimentacao",
        "queixa", "observacoes"
    ];

    const paciente = {
        id: Date.now()
    };

    campos.forEach(id => {
        paciente[id] = document.getElementById(id).value;
    });

    pacientes.push(paciente);

    salvarDados();

    formulario.reset();

    atualizarLista();

    alert("Ficha de anamnese cadastrada com sucesso!");

});

// Salvar no navegador
function salvarDados() {

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );

}

// Atualizar lista de pacientes
function atualizarLista() {

    const lista = document.getElementById("listaPacientes");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    const filtrados = pacientes.filter(paciente =>
        paciente.nome.toLowerCase().includes(pesquisa)
    );

    if (filtrados.length === 0) {

        lista.textContent = "Nenhum paciente encontrado.";

        return;
    }

    filtrados.forEach(paciente => {

        const card = document.createElement("div");
        card.className = "paciente";

        const titulo = document.createElement("h3");
        titulo.textContent = paciente.nome;

        const telefone = document.createElement("p");
        telefone.textContent =
            "Telefone: " + paciente.telefone;

        const nascimento = document.createElement("p");
        nascimento.textContent =
            "Nascimento: " + paciente.nascimento;

        const queixa = document.createElement("p");
        queixa.textContent =
            "Queixa: " + paciente.queixa;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoImprimir = document.createElement("button");
        botaoImprimir.className = "imprimir";
        botaoImprimir.textContent = "Imprimir ficha";

        botaoImprimir.addEventListener("click", () => {
            imprimirFicha(paciente.id);
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", () => {
            excluirPaciente(paciente.id);
        });

        acoes.append(botaoImprimir, botaoExcluir);

        card.append(
            titulo,
            telefone,
            nascimento,
            queixa,
            acoes
        );

        lista.appendChild(card);

    });

}

// Excluir paciente
function excluirPaciente(id) {

    if (confirm("Deseja excluir esta ficha?")) {

        pacientes = pacientes.filter(
            paciente => paciente.id !== id
        );

        salvarDados();

        atualizarLista();

    }

}

// Imprimir ficha
function imprimirFicha(id) {

    const paciente = pacientes.find(
        p => p.id === id
    );

    if (!paciente) return;

    const janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de janelas para imprimir.");
        return;
    }

    const nomes = {
        nascimento: "Data de nascimento",
        cpf: "CPF",
        telefone: "Telefone",
        email: "E-mail",
        profissao: "Profissão",
        sexo: "Sexo",
        endereco: "Endereço",
        alergia: "Possui alergias",
        descricaoAlergia: "Descrição das alergias",
        doenca: "Possui doenças",
        descricaoDoenca: "Descrição das doenças",
        medicamento: "Utiliza medicamentos",
        descricaoMedicamento: "Medicamentos utilizados",
        cirurgia: "Já realizou cirurgia",
        descricaoCirurgia: "Descrição das cirurgias",
        historicoFamiliar: "Histórico familiar",
        descricaoFamiliar: "Doenças na família",
        atividade: "Atividade física",
        fuma: "Tabagismo",
        alcool: "Consumo de álcool",
        alimentacao: "Alimentação",
        queixa: "Queixa principal",
        observacoes: "Observações"
    };

    const conteudo = Object.entries(nomes).map(([chave, nome]) => `
        <p><strong>${nome}:</strong>
        ${escaparHTML(paciente[chave] || "Não informado")}</p>
    `).join("");

    janela.document.write(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Ficha de Anamnese</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 30px;
                    color: #333;
                }
                h1 {
                    color: #164e63;
                    text-align: center;
                }
                h2 {
                    color: #0e7490;
                    margin-top: 25px;
                }
                p {
                    border-bottom: 1px solid #ddd;
                    padding: 8px 0;
                }
            </style>
        </head>
        <body>
            <h1>Ficha de Anamnese</h1>
            <h2>Paciente: ${escaparHTML(paciente.nome)}</h2>
            ${conteudo}
            <p>Assinatura do paciente: _______________________</p>
            <p>Data: ____/____/________</p>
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

// Proteger texto exibido na impressão
function escaparHTML(valor) {

    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);

}

// Pesquisa de pacientes
document.getElementById("pesquisa")
    .addEventListener("input", atualizarLista);

// Carregar pacientes ao abrir
atualizarLista();
