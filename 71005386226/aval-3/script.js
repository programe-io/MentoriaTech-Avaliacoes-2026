
const horarios = [
    "07:00 - 07:50",
    "07:50 - 08:40",
    "08:40 - 09:30",
    "09:50 - 10:40",
    "10:40 - 11:30",
    "11:30 - 12:20",
    "13:00 - 13:50",
    "13:50 - 14:40",
    "14:40 - 15:30",
    "15:50 - 16:40",
    "16:40 - 17:30"
];

const dias = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira"
];

let aulas = JSON.parse(
    localStorage.getItem("aulasEscolares") || "[]"
);

const formulario = document.getElementById("formHorario");

function salvarDados() {
    localStorage.setItem(
        "aulasEscolares",
        JSON.stringify(aulas)
    );
}

function renderizarTabela() {
    const corpo = document.getElementById("corpoTabela");

    corpo.innerHTML = "";

    horarios.forEach(horario => {
        const linha = document.createElement("tr");

        const colunaHorario = document.createElement("td");
        colunaHorario.textContent = horario;
        linha.appendChild(colunaHorario);

        dias.forEach(dia => {
            const coluna = document.createElement("td");

            const aula = aulas.find(item =>
                item.dia === dia &&
                item.horario === horario
            );

            if (aula) {
                const caixa = document.createElement("div");
                caixa.className = "aula";

                const nomeDisciplina = document.createElement("strong");
                nomeDisciplina.textContent = aula.disciplina;

                const nomeProfessor = document.createElement("span");
                nomeProfessor.textContent = "Prof.: " + aula.professor;

                const nomeTurma = document.createElement("span");
                nomeTurma.textContent = "Turma: " + aula.turma;

                const acoes = document.createElement("div");
                acoes.className = "acoes";

                const botaoExcluir = document.createElement("button");
                botaoExcluir.className = "excluir";
                botaoExcluir.textContent = "Excluir";

                botaoExcluir.addEventListener("click", () => {
                    excluirAula(aula.id);
                });

                acoes.appendChild(botaoExcluir);

                caixa.appendChild(nomeDisciplina);
                caixa.appendChild(nomeProfessor);
                caixa.appendChild(nomeTurma);
                caixa.appendChild(acoes);

                coluna.appendChild(caixa);
            }

            linha.appendChild(coluna);
        });

        corpo.appendChild(linha);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const novaAula = {
        id: Date.now(),
        dia: document.getElementById("dia").value,
        horario: document.getElementById("horario").value,
        turma: document.getElementById("turma").value.trim(),
        disciplina: document.getElementById("disciplina").value.trim(),
        professor: document.getElementById("professor").value.trim()
    };

    const conflito = aulas.find(aula =>
        aula.dia === novaAula.dia &&
        aula.horario === novaAula.horario &&
        aula.turma === novaAula.turma
    );

    if (conflito) {
        alert("Já existe uma aula cadastrada para esta turma nesse horário!");
        return;
    }

    aulas.push(novaAula);

    salvarDados();
    renderizarTabela();

    formulario.reset();

    alert("Aula cadastrada com sucesso!");
});

function excluirAula(id) {
    if (confirm("Deseja realmente excluir esta aula?")) {
        aulas = aulas.filter(aula => aula.id !== id);

        salvarDados();
        renderizarTabela();
    }
}

// Exibir os horários ao abrir o sistema
renderizarTabela();
