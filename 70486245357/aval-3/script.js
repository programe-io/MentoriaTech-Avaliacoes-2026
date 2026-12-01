
let pacientes = JSON.parse(
    localStorage.getItem("pacientes") || "[]"
);

const form = document.getElementById("formPaciente");
const lista = document.getElementById("listaPacientes");
const pesquisa = document.getElementById("pesquisa");

function salvarDados() {
    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

function atualizarLista() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = pacientes.filter(paciente =>
        paciente.nome.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 5;
        celula.textContent = "Nenhum paciente encontrado.";

        linha.appendChild(celula);
        lista.appendChild(linha);
        return;
    }

    filtrados.forEach(paciente => {
        const linha = document.createElement("tr");

        const valores = [
            paciente.nome,
            paciente.nascimento,
            paciente.telefone,
            paciente.profissional
        ];

        valores.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor || "-";
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const detalhes = document.createElement("button");
        detalhes.textContent = "Ver ficha";
        detalhes.className = "btn-detalhes";

        detalhes.addEventListener("click", () => {
            verFicha(paciente.id);
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";

        excluir.addEventListener("click", () => {
            excluirPaciente(paciente.id);
        });

        acoes.appendChild(detalhes);
        acoes.appendChild(excluir);

        linha.appendChild(acoes);
        lista.appendChild(linha);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        id: Date.now() + Math.random(),

        nome: document.getElementById("nome").value.trim(),

        nascimento: document.getElementById("nascimento").value,

        sexo: document.getElementById("sexo").value,

        cpf: document.getElementById("cpf").value.trim(),

        telefone: document.getElementById("telefone").value.trim(),

        convenio: document.getElementById("convenio").value.trim(),

        queixa: document.getElementById("queixa").value.trim(),

        historico: document.getElementById("historico").value.trim(),

        alergias: document.getElementById("alergias").value.trim(),

        medicamentos: document.getElementById("medicamentos").value.trim(),

        pressao: document.getElementById("pressao").value.trim(),

        temperatura: document.getElementById("temperatura").value,

        frequencia: document.getElementById("frequencia").value,

        saturacao: document.getElementById("saturacao").value,

        observacoes: document.getElementById("observacoes").value.trim(),

        profissional: document.getElementById("profissional").value.trim()
    };

    if (!paciente.nome || !paciente.nascimento || !paciente.queixa) {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    pacientes.push(paciente);

    salvarDados();
    atualizarLista();

    form.reset();

    alert("Ficha do paciente cadastrada com sucesso!");
});

function verFicha(id) {
    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) return;

    const ficha = `
FICHA DE ANAMNESE HOSPITALAR

DADOS PESSOAIS
Nome: ${paciente.nome}
Nascimento: ${paciente.nascimento}
Sexo: ${paciente.sexo}
CPF: ${paciente.cpf}
Telefone: ${paciente.telefone}
Convênio: ${paciente.convenio}

INFORMAÇÕES CLÍNICAS
Queixa principal: ${paciente.queixa}
Histórico de doenças: ${paciente.historico}
Alergias: ${paciente.alergias}
Medicamentos: ${paciente.medicamentos}

SINAIS VITAIS
Pressão arterial: ${paciente.pressao}
Temperatura: ${paciente.temperatura}
Frequência cardíaca: ${paciente.frequencia}
Saturação: ${paciente.saturacao}

OBSERVAÇÕES
${paciente.observacoes}

Profissional responsável: ${paciente.profissional}
`;

    alert(ficha);
}

function excluirPaciente(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    pacientes = pacientes.filter(
        paciente => paciente.id !== id
    );

    salvarDados();
    atualizarLista();

    alert("Ficha excluída com sucesso!");
}

pesquisa.addEventListener("input", atualizarLista);

atualizarLista();
