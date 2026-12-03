
function cadastrar() {
    let nome = document.getElementById("nome").value;
    let turma = document.getElementById("turma").value;

    if (nome === "" || turma === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let lista = document.getElementById("lista");

    let aluno = document.createElement("li");
    aluno.textContent = nome + " - " + turma;

    lista.appendChild(aluno);

    document.getElementById("nome").value = "";
    document.getElementById("turma").value = "";
}
