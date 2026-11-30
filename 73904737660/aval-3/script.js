
const formulario = document.getElementById("formAnamnese");

// Define a data atual
document.getElementById("dataAtual").value =
    new Date().toISOString().split("T")[0];

// Salvar ficha
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = new FormData(formulario);
    const ficha = {};

    for (const [campo, valor] of dados.entries()) {
        ficha[campo] = valor;
    }

    // Salva no navegador
    let fichas = JSON.parse(
        localStorage.getItem("fichasAnamnese")
    ) || [];

    fichas.push(ficha);

    localStorage.setItem(
        "fichasAnamnese",
        JSON.stringify(fichas)
    );

    alert("Ficha de anamnese salva com sucesso!");

    formulario.reset();
});

// Imprimir ficha
function imprimirFicha() {
    window.print();
}

// Limpar formulário
formulario.addEventListener("reset", function() {
    setTimeout(() => {
        document.getElementById("dataAtual").value =
            new Date().toISOString().split("T")[0];
    }, 0);
});
