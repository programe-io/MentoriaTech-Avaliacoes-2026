
const form = document.getElementById("formAnalise");
const lista = document.getElementById("listaFichas");

let fichas = JSON.parse(localStorage.getItem("fichasAnalise")) || [];

let proximoId = fichas.length
    ? Math.max(...fichas.map(f => f.id)) + 1
    : 1;

// Data atual
document.getElementById("dataAnalise").value =
    new Date().toISOString().split("T")[0];

// Atualiza número da ficha
function atualizarNumero() {
    document.getElementById("numeroFicha").textContent =
        String(proximoId).padStart(3, "0");
}

// Salvar ficha
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ficha = {
        id: proximoId,
        nome: document.getElementById("nome").value,
        documento: document.getElementById("documento").value,
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        responsavel: document.getElementById("responsavel").value,
        tipo: document.getElementById("tipo").value,
        data: document.getElementById("dataAnalise").value,
        prioridade: document.getElementById("prioridade").value,
        status: document.getElementById("status").value,
        criterio1: document.getElementById("criterio1").value,
        criterio2: document.getElementById("criterio2").value,
        criterio3: document.getElementById("criterio3").value,
        descricao: document.getElementById("descricao").value,
        observacoes: document.getElementById("observacoes").value,
        recomendacoes: document.getElementById("recomendacoes").value
    };

    fichas.push(ficha);

    localStorage.setItem("fichasAnalise", JSON.stringify(fichas));

    proximoId++;

    atualizarTabela();
    atualizarEstatisticas();

    form.reset();

    document.getElementById("dataAnalise").value =
        new Date().toISOString().split("T")[0];

    atualizarNumero();

    alert("Ficha cadastrada com sucesso!");

    document.getElementById("registros").scrollIntoView({
        behavior: "smooth"
    });
});

// Criar tabela
function atualizarTabela(filtro = "") {
    lista.innerHTML = "";

    const resultado = fichas.filter(ficha =>
        ficha.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        ficha.tipo.toLowerCase().includes(filtro.toLowerCase())
    );

    if (resultado.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="6" class="empty">
                    Nenhuma ficha encontrada.
                </td>
            </tr>
        `;
        return;
    }

    resultado.forEach(ficha => {

        let classe = "";

        if (ficha.status === "Concluída") {
            classe = "concluida";
        } else if (ficha.status === "Pendente") {
            classe = "pendente";
        } else {
            classe = "andamento-status";
        }

        const linha = document.createElement("tr");

        const codigo = document.createElement("td");
        codigo.textContent = "#" + String(ficha.id).padStart(3, "0");

        const nome = document.createElement("td");
        nome.textContent = ficha.nome;

        const tipo = document.createElement("td");
        tipo.textContent = ficha.tipo;

        const data = document.createElement("td");
        data.textContent = formatarData(ficha.data);

        const status = document.createElement("td");
        const etiqueta = document.createElement("span");
        etiqueta.className = "badge-status " + classe;
        etiqueta.textContent = ficha.status;
        status.appendChild(etiqueta);

        const acoes = document.createElement("td");

        const visualizar = document.createElement("button");
        visualizar.className = "action-btn";
        visualizar.textContent = "Ver";
        visualizar.addEventListener("click", () => visualizarFicha(ficha.id));

        const imprimir = document.createElement("button");
        imprimir.className = "action-btn";
        imprimir.textContent = "PDF";
        imprimir.addEventListener("click", () => imprimirFicha(ficha.id));

        const excluir = document.createElement("button");
        excluir.className = "action-btn delete-btn";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => excluirFicha(ficha.id));

        acoes.append(visualizar, imprimir, excluir);

        linha.append(codigo, nome, tipo, data, status, acoes);

        lista.appendChild(linha);
    });
}

// Formatar data
function formatarData(data) {
    if (!data) return "-";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

// Estatísticas
function atualizarEstatisticas() {
    document.getElementById("totalFichas").textContent = fichas.length;

    document.getElementById("concluidas").textContent =
        fichas.filter(f => f.status === "Concluída").length;

    document.getElementById("andamento").textContent =
        fichas.filter(f => f.status === "Em andamento").length;
}

// Pesquisar
document.getElementById("busca").addEventListener("input", function() {
    atualizarTabela(this.value);
});

// Visualizar ficha
function visualizarFicha(id) {
    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    const conteudo = `
FICHA DE ANÁLISE #${ficha.id}

DADOS PESSOAIS
Nome: ${ficha.nome}
Documento: ${ficha.documento || "-"}
Nascimento: ${formatarData(ficha.nascimento)}
Telefone: ${ficha.telefone || "-"}
E-mail: ${ficha.email || "-"}
Responsável: ${ficha.responsavel || "-"}

INFORMAÇÕES DA ANÁLISE
Tipo: ${ficha.tipo}
Data: ${formatarData(ficha.data)}
Prioridade: ${ficha.prioridade}
Status: ${ficha.status}

AVALIAÇÃO
Critério 1: ${ficha.criterio1 || "-"}
Critério 2: ${ficha.criterio2 || "-"}
Critério 3: ${ficha.criterio3 || "-"}

DESCRIÇÃO
${ficha.descricao}

OBSERVAÇÕES
${ficha.observacoes || "-"}

RECOMENDAÇÕES
${ficha.recomendacoes || "-"}
    `;

    alert(conteudo);
}

// Imprimir ficha
function imprimirFicha(id) {
    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    const janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de janelas para imprimir a ficha.");
        return;
    }

    const campos = [
        ["Nome", ficha.nome],
        ["Documento", ficha.documento],
        ["Nascimento", formatarData(ficha.nascimento)],
        ["Telefone", ficha.telefone],
        ["E-mail", ficha.email],
        ["Responsável", ficha.responsavel],
        ["Tipo", ficha.tipo],
        ["Data", formatarData(ficha.data)],
        ["Prioridade", ficha.prioridade],
        ["Status", ficha.status],
        ["Critério 1", ficha.criterio1],
        ["Critério 2", ficha.criterio2],
        ["Critério 3", ficha.criterio3],
        ["Descrição", ficha.descricao],
        ["Observações", ficha.observacoes],
        ["Recomendações", ficha.recomendacoes]
    ];

    janela.document.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Ficha de Análise</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 35px;
                    color: #222;
                }

                h1 {
                    color: #6148bd;
                    border-bottom: 2px solid #6148bd;
                    padding-bottom: 12px;
                }

                .campo {
                    padding: 12px 0;
                    border-bottom: 1px solid #ddd;
                    white-space: pre-wrap;
                }

                strong {
                    display: block;
                    margin-bottom: 5px;
                    color: #6148bd;
                }

                @media print {
                    body { padding: 10px; }
                }
            </style>
        </head>
        <body>
            <h1>Ficha de Análise #${ficha.id}</h1>
            ${campos.map(([titulo, valor]) => `
                <div class="campo">
                    <strong>${titulo}</strong>
                    ${escaparHTML(valor || "-")}
                </div>
            `).join("")}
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

// Evita inserir HTML vindo dos campos do usuário
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

// Excluir ficha
function excluirFicha(id) {
    const confirmar = confirm("Deseja realmente excluir esta ficha?");

    if (!confirmar) return;

    fichas = fichas.filter(f => f.id !== id);

    localStorage.setItem("fichasAnalise", JSON.stringify(fichas));

    atualizarTabela();
    atualizarEstatisticas();
}

// Navegação
function irParaFormulario() {
    document.getElementById("formulario").scrollIntoView({
        behavior: "smooth"
    });
}

// Inicialização
atualizarNumero();
atualizarTabela();
atualizarEstatisticas();
