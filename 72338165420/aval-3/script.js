
let pacientes = JSON.parse(
    localStorage.getItem("fichasAnamnese") || "[]"
);

const formulario = document.getElementById("formAnamnese");
const lista = document.getElementById("listaPacientes");
const pesquisa = document.getElementById("pesquisa");

// SALVAR DADOS NO NAVEGADOR

function salvarDados() {
    localStorage.setItem(
        "fichasAnamnese",
        JSON.stringify(pacientes)
    );
}

// CAPTURAR INFORMAÇÕES

function obterValor(id) {
    return document.getElementById(id).value.trim();
}

function obterOpcao(nome) {
    return document.querySelector(
        `input[name="${nome}"]:checked`
    )?.value || "";
}

// CADASTRAR FICHA

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = obterValor("nome");
    const nascimento = obterValor("nascimento");
    const consentimento = document.getElementById(
        "consentimento"
    ).checked;

    if (!nome || !nascimento || !consentimento) {
        alert("Preencha os campos obrigatórios.");
        return;
    }

    const dataNascimento = new Date(
        nascimento + "T00:00:00"
    );

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (
        isNaN(dataNascimento.getTime()) ||
        dataNascimento > hoje
    ) {
        alert("Informe uma data de nascimento válida.");
        return;
    }

    const paciente = {

        id: Date.now(),

        nome,
        nascimento,

        sexo: obterValor("sexo"),
        telefone: obterValor("telefone"),
        email: obterValor("email"),
        profissao: obterValor("profissao"),

        doenca: obterOpcao("doenca"),
        doencas: obterValor("doencas"),

        alergia: obterOpcao("alergia"),
        alergias: obterValor("alergias"),

        medicamento: obterOpcao("medicamento"),
        medicamentos: obterValor("medicamentos"),

        familia: obterOpcao("familia"),
        historicoFamiliar: obterValor(
            "historicoFamiliar"
        ),

        atividade: obterValor("atividade"),
        alimentacao: obterValor("alimentacao"),
        sono: obterValor("sono"),
        alcool: obterValor("alcool"),

        queixa: obterValor("queixa"),
        tempoSintomas: obterValor("tempoSintomas"),
        observacoes: obterValor("observacoes"),

        dataCadastro: new Date().toLocaleDateString("pt-BR")
    };

    pacientes.push(paciente);

    salvarDados();
    atualizarLista();

    formulario.reset();

    alert("Ficha cadastrada com sucesso!");

});

// ATUALIZAR LISTA

function atualizarLista() {

    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = pacientes.filter(p =>
        p.nome.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {

        lista.textContent = pacientes.length === 0
            ? "Nenhuma ficha cadastrada."
            : "Nenhum paciente encontrado.";

        return;
    }

    filtrados.forEach(p => {

        const cartao = document.createElement("div");
        cartao.className = "paciente";

        const informacoes = document.createElement("div");

        const titulo = document.createElement("h3");
        titulo.textContent = p.nome;

        const detalhe = document.createElement("p");
        detalhe.textContent =
            `Nascimento: ${p.nascimento.split("-").reverse().join("/")} | Cadastro: ${p.dataCadastro}`;

        informacoes.append(titulo, detalhe);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const visualizar = document.createElement("button");
        visualizar.className = "visualizar";
        visualizar.textContent = "Visualizar";

        visualizar.addEventListener("click", () => {
            visualizarFicha(p.id);
        });

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {
            excluirFicha(p.id);
        });

        acoes.append(visualizar, excluir);

        cartao.append(informacoes, acoes);

        lista.appendChild(cartao);

    });

}

// VISUALIZAR FICHA COMPLETA

function visualizarFicha(id) {

    const p = pacientes.find(item => item.id === id);

    if (!p) return;

    const detalhes = [
        ["Nome", p.nome],
        ["Nascimento", p.nascimento],
        ["Sexo", p.sexo],
        ["Telefone", p.telefone],
        ["E-mail", p.email],
        ["Profissão", p.profissao],
        ["Possui doença?", p.doenca],
        ["Doenças", p.doencas],
        ["Possui alergia?", p.alergia],
        ["Alergias", p.alergias],
        ["Usa medicamentos?", p.medicamento],
        ["Medicamentos", p.medicamentos],
        ["Histórico familiar", p.familia],
        ["Doenças na família", p.historicoFamiliar],
        ["Atividade física", p.atividade],
        ["Alimentação", p.alimentacao],
        ["Sono", p.sono],
        ["Bebidas alcoólicas", p.alcool],
        ["Queixa principal", p.queixa],
        ["Tempo dos sintomas", p.tempoSintomas],
        ["Observações", p.observacoes]
    ];

    const conteudo = detalhes
        .map(([campo, valor]) =>
            `${campo}: ${valor || "Não informado"}`
        )
        .join("\n\n");

    alert(conteudo);

}

// EXCLUIR FICHA

function excluirFicha(id) {

    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    pacientes = pacientes.filter(p => p.id !== id);

    salvarDados();
    atualizarLista();

}

// PESQUISAR PACIENTES

pesquisa.addEventListener("input", atualizarLista);

// INICIALIZAR SISTEMA

atualizarLista();
