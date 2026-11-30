
const formulario = document.getElementById("anamneseForm");

// Preencher data atual
document.getElementById("dataAtendimento").value =
    new Date().toISOString().split("T")[0];

// Salvar anamnese
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const dados = new FormData(formulario);

    const paciente = {};

    dados.forEach((valor, campo) => {
        paciente[campo] = valor;
    });

    // Recuperar registros existentes
    let anamneses = JSON.parse(
        localStorage.getItem("anamneses")
    ) || [];

    paciente.id = Date.now();
    paciente.dataRegistro = new Date().toLocaleString("pt-BR");

    // Adicionar novo registro
    anamneses.push(paciente);

    // Salvar no navegador
    localStorage.setItem(
        "anamneses",
        JSON.stringify(anamneses)
    );

    alert("Anamnese salva com sucesso!");

    console.log("Dados salvos:", paciente);

});

// Imprimir anamnese
function imprimirAnamnese() {

    if (!formulario.reportValidity()) {
        return;
    }

    window.print();

}

// Limpar formulário
formulario.addEventListener("reset", function() {

    setTimeout(() => {
        document.getElementById("dataAtendimento").value =
            new Date().toISOString().split("T")[0];
    }, 0);

});
