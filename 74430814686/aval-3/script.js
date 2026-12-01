
const formulario = document.getElementById("formAnamnese");

const botaoLimpar = document.getElementById("limpar");

const botaoImprimir = document.getElementById("imprimir");

// LIMPAR FORMULÁRIO
botaoLimpar.addEventListener("click", function() {

    const confirmar = confirm(
        "Deseja realmente limpar todos os campos da ficha?"
    );

    if (confirmar) {
        formulario.reset();
    }

});

// IMPRIMIR OU SALVAR EM PDF
botaoImprimir.addEventListener("click", function() {

    window.print();

});
