
const formulario = document.getElementById("formAnamnese");

// Salvar ficha no navegador
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = new FormData(formulario);
    const ficha = {};

    dados.forEach((valor, chave) => {
        ficha[chave] = valor;
    });

    // Criar identificador para cada ficha
    ficha.id = Date.now();

    // Recuperar fichas existentes
    let fichas = JSON.parse(
        localStorage.getItem("fichasAnamnese")
    ) || [];

    fichas.push(ficha);

    // Salvar no navegador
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

// Preencher automaticamente a data do atendimento
document.querySelector(
    '[name="dataAtendimento"]'
).value = new Date().toISOString().split("T")[0];
