
// FICHA DE ANAMNESE - MENTORIAS TECH
// PARTE 1

const form = document.getElementById("anamnesisForm");

const preview = document.getElementById("preview");

const previewContent = document.getElementById(
    "previewContent"
);

// CONFIGURAR CAMPOS QUE DEPENDEM DE RESPOSTAS

const camposCondicionais = [
    {
        select: "allergies",
        box: "allergyDetailsBox",
        detail: "allergyDetails"
    },
    {
        select: "medications",
        box: "medicationDetailsBox",
        detail: "medicationDetails"
    },
    {
        select: "conditions",
        box: "conditionDetailsBox",
        detail: "conditionDetails"
    },
    {
        select: "surgeries",
        box: "surgeryDetailsBox",
        detail: "surgeryDetails"
    }
];

// MOSTRAR OU ESCONDER CAMPOS ADICIONAIS

function configurarCampos() {

    camposCondicionais.forEach(campo => {

        const select = document.getElementById(campo.select);

        const box = document.getElementById(campo.box);

        const detail = document.getElementById(campo.detail);

        function atualizarCampo() {

            const respondeuSim = select.value === "sim";

            box.hidden = !respondeuSim;

            detail.required = respondeuSim;

            if (!respondeuSim) {
                detail.value = "";
            }

        }

        select.addEventListener("change", atualizarCampo);

        atualizarCampo();

    });

}

// FORMATAR DATA

function formatarData(data) {

    if (!data) {
        return "Não informado";
    }

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}

// OBTER VALOR DOS CAMPOS

function obterValor(id) {

    return document.getElementById(id).value.trim();

}

// CRIAR CAMPO NA PRÉ-VISUALIZAÇÃO

function adicionarItem(lista, titulo, valor) {

    const item = document.createElement("div");

    item.className = "preview-item";

    const rotulo = document.createElement("strong");

    rotulo.textContent = titulo;

    const conteudo = document.createElement("span");

    conteudo.textContent = valor || "Não informado";

    item.appendChild(rotulo);

    item.appendChild(conteudo);

    lista.appendChild(item);

}

// GERAR PRÉ-VISUALIZAÇÃO

function gerarPreview() {

    const nome = obterValor("patientName");

    const idade = obterValor("age");

    const data = formatarData(obterValor("date"));

    const motivo = obterValor("reason");

    const duracao = obterValor("duration");

    const alergias = obterValor("allergies");

    const alergiasDetalhes = obterValor("allergyDetails");

    const medicamentos = obterValor("medications");

    const medicamentosDetalhes = obterValor(
        "medicationDetails"
    );

    const condicoes = obterValor("conditions");

    const condicoesDetalhes = obterValor(
        "conditionDetails"
    );

    const cirurgias = obterValor("surgeries");

    const cirurgiasDetalhes = obterValor(
        "surgeryDetails"
    );

    const lista = document.createElement("div");

    lista.className = "preview-list";

    adicionarItem(lista, "Nome", nome);

    adicionarItem(lista, "Idade", `${idade} anos`);

    adicionarItem(lista, "Data do atendimento", data);

    adicionarItem(lista, "Motivo do atendimento", motivo);

    adicionarItem(lista, "Duração da condição", duracao);

    adicionarItem(
        lista,
        "Alergias",
        alergias === "sim"
            ? `Sim: ${alergiasDetalhes}`
            : "Não"
    );

    adicionarItem(
        lista,
        "Uso de medicamentos",
        medicamentos === "sim"
            ? `Sim: ${medicamentosDetalhes}`
            : "Não"
    );

    adicionarItem(
        lista,
        "Condições de saúde",
        condicoes === "sim"
            ? `Sim: ${condicoesDetalhes}`
            : "Não"
    );

    adicionarItem(
        lista,
        "Cirurgias ou tratamentos anteriores",
        cirurgias === "sim"
            ? `Sim: ${cirurgiasDetalhes}`
            : "Não"
    );

    previewContent.replaceChildren(lista);

    preview.hidden = false;

    preview.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// VALIDAR E VISUALIZAR A FICHA

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    gerarPreview();

});

// LIMPAR FORMULÁRIO

document.getElementById("clearButton").addEventListener(
    "click",
    function() {

        form.reset();

        configurarCampos();

        preview.hidden = true;

        previewContent.replaceChildren();

    }
);

// FECHAR VISUALIZAÇÃO

document.getElementById("closePreview").addEventListener(
    "click",
    function() {

        preview.hidden = true;

    }
);

// INICIAR SISTEMA

configurarCampos();
