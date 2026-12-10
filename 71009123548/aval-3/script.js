
const dias = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira"
];

const horarios = [
    "07:00 - 07:50",
    "07:50 - 08:40",
    "08:40 - 09:30",
    "09:50 - 10:40",
    "10:40 - 11:30"
];

let aulas = JSON.parse(
    localStorage.getItem("aulasEscolares") || "[]"
);

const form = document.getElementById("formAula");

function salvar() {
    localStorage.setItem(
        "aulasEscolares",
        JSON.stringify(aulas)
    );
}

function renderizarGrade() {
    const tabela = document.getElementById("corpoTabela");
    tabela.innerHTML = "";

    horarios.forEach(horario => {
        const linha = document.createElement("tr");

        const colunaHorario = document.createElement("th");
        colunaHorario.textContent = horario;
        linha.appendChild(colunaHorario);

        dias.forEach(dia => {
            const coluna = document.createElement("td");

            const aula = aulas.find(item =>
                item.dia === dia &&
                item.horario === horario
            );

            if (aula) {
                const card = document.createElement("div");
                card.className = "aula";

                const materia = document.createElement("strong");
                materia.textContent = aula.materia;

                const professor = document.createElement("small");
                professor.textContent = aula.professor;

                const excluir = document.createElement("button");
                excluir.className = "excluir";
                excluir.textContent = "Excluir";

                excluir.onclick = () => {
                    aulas = aulas.filter(item => item.id !== aula.id);
                    salvar();
                    renderizarGrade();
                };

                card.append(materia, professor, excluir);
                coluna.appendChild(card);
            }

            linha.appendChild(coluna);
        });

        tabela.appendChild(linha);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const materia = document.getElementById("materia").value.trim();
    const professor = document.getElementById("professor").value.trim();
    const dia = document.getElementById("dia").value;
    const horario = document.getElementById("horario").value;

    const ocupado = aulas.some(aula =>
        aula.dia === dia &&
        aula.horario === horario
    );

    if (ocupado) {
        alert("Este horário já está ocupado!");
        return;
    }

    aulas.push({
        id: Date.now(),
        materia,
        professor,
        dia,
        horario
    });

    salvar();
    renderizarGrade();
    form.reset();
});

renderizarGrade();
