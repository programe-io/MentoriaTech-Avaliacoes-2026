
const formulario = document.getElementById("anamnese");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!formulario.reportValidity()) {
        return;
    }

    resultado.style.display = "block";

    window.print();
});

formulario.addEventListener("reset", function() {
    resultado.style.display = "none";
});
