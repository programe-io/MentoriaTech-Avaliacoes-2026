
let professores = JSON.parse(
    localStorage.getItem("professores")
) || [
    { id: 1, nome: "Professor João", materia: "Matemática", votos: 0 },
    { id: 2, nome: "Professora Maria", materia: "Português", votos: 0 },
    { id: 3, nome: "Professor Pedro", materia: "História", votos: 0 },
    { id: 4, nome: "Professora Ana", materia: "Ciências", votos: 0 }
];

let jaVotou = localStorage.getItem("jaVotou") === "sim";

function salvarDados() {
    localStorage.setItem(
        "professores",
        JSON.stringify(professores)
    );
}

function mostrarProfessores() {
    const lista = document.getElementById("lista-professores");

    lista.innerHTML = "";

    professores.forEach(professor => {
        lista.innerHTML += `
            <div class="professor">
                <div class="icone">👨‍🏫</div>

                <h3>${professor.nome}</h3>

                <p>${professor.materia}</p>

                <button
                    onclick="votar(${professor.id})"
                    ${jaVotou ? "disabled" : ""}
                >
                    ${jaVotou ? "Votação realizada" : "VOTAR"}
                </button>
            </div>
        `;
    });
}

function votar(id) {
    if (jaVotou) {
        alert("Você já votou!");
        return;
    }

    const professor = professores.find(p => p.id === id);

    if (!professor) return;

    const confirmar = confirm(
        "Confirma seu voto em " + professor.nome + "?"
    );

    if (!confirmar) return;

    professor.votos++;

    jaVotou = true;

    localStorage.setItem("jaVotou", "sim");

    salvarDados();

    mostrarProfessores();
    mostrarResultados();

    alert("Seu voto foi registrado com sucesso!");
}

function adicionarProfessor() {
    const nome = document
        .getElementById("nome-professor")
        .value.trim();

    const materia = document
        .getElementById("materia-professor")
        .value.trim();

    if (!nome || !materia) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoProfessor = {
        id: Date.now(),
        nome: nome,
        materia: materia,
        votos: 0
    };

    professores.push(novoProfessor);

    salvarDados();

    document.getElementById("nome-professor").value = "";
    document.getElementById("materia-professor").value = "";

    mostrarProfessores();
    mostrarResultados();

    alert("Professor cadastrado com sucesso!");
}

function mostrarResultados() {
    const resultados = document.getElementById("resultados");

    resultados.innerHTML = "";

    const totalVotos = professores.reduce(
        (total, professor) => total + professor.votos,
        0
    );

    const ordenados = [...professores].sort(
        (a, b) => b.votos - a.votos
    );

    resultados.innerHTML += `
        <h3>Total de votos: ${totalVotos}</h3>
        <br>
    `;

    ordenados.forEach(professor => {
        const porcentagem = totalVotos > 0
            ? (professor.votos / totalVotos) * 100
            : 0;

        resultados.innerHTML += `
            <div class="resultado-item">
                <strong>${professor.nome}</strong>

                <span>
                    ${professor.votos} votos
                    (${porcentagem.toFixed(1)}%)
                </span>

                <div class="barra">
                    <div
                        class="progresso"
                        style="width: ${porcentagem}%"
                    ></div>
                </div>
            </div>
        `;
    });
}

mostrarProfessores();
mostrarResultados();
