
// Selecionando os elementos

const formulario = document.getElementById("formAnamnese");

const btnLimpar = document.getElementById("btnLimpar");

const btnImprimir = document.getElementById("btnImprimir");


// BOTÃO LIMPAR

btnLimpar.addEventListener("click", function() {

    const confirmar = confirm(
        "Deseja realmente limpar todos os campos da ficha?"
    );

    if (confirmar) {

        formulario.reset();

        document.getElementById("anotacoes").value = "";

        alert("Ficha limpa com sucesso!");

    }

});


// BOTÃO IMPRIMIR / SALVAR PDF

btnImprimir.addEventListener("click", function() {

    window.print();

});


// MÁSCARA SIMPLES PARA TELEFONES

const telefones = document.querySelectorAll(
    'input[type="tel"]'
);

telefones.forEach(function(campo) {

    campo.addEventListener("input", function() {

        let numero = campo.value.replace(/\D/g, "");

        if (numero.length > 11) {
            numero = numero.slice(0, 11);
        }

        if (numero.length <= 10) {

            numero = numero.replace(
                /^(\d{2})(\d)/,
                "($1) $2"
            );

            numero = numero.replace(
                /(\d{4})(\d)/,
                "$1-$2"
            );

        } else {

            numero = numero.replace(
                /^(\d{2})(\d)/,
                "($1) $2"
            );

            numero = numero.replace(
                /(\d{5})(\d)/,
                "$1-$2"
            );

        }

        campo.value = numero;

    });

});


// CONFERIR PREENCHIMENTO

formulario.addEventListener("change", function() {

    console.log("Ficha de anamnese atualizada.");

});


// MENSAGEM NO CONSOLE

console.log("Sistema de Anamnese carregado com sucesso!");
