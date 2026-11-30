const form = document.getElementById("formAnamnese");
const campoData = document.getElementById("data");

// Preenche a data atual automaticamente
const hoje = new Date();
const dataAtual = new Date(
    hoje.getTime() - hoje.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

campoData.value = dataAtual;

// Gera a ficha para impressão
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    window.print();
});

// Limpa os campos e restaura a data atual
form.addEventListener("reset", function () {
    setTimeout(() => {
        campoData.value = dataAtual;
    }, 0);
});