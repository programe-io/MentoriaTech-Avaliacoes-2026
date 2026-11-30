// SELECIONAR ELEMENTOS
const formulario = document.querySelector("form");
const botao = document.querySelector("button");

// EVENTO DE ENVIO DO FORMULÁRIO
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if (nome === "" || email === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    alert("Cadastro realizado com sucesso! Bem-vindo, " + nome + "!");

    formulario.reset();
});

// EFEITO NO BOTÃO
botao.addEventListener("mouseover", function() {
    botao.style.backgroundColor = "#004f70";
});

botao.addEventListener("mouseout", function() {
    botao.style.backgroundColor = "#008cba";
});

// MENSAGEM DE BOAS-VINDAS
console.log("Página carregada com sucesso!");
console.log("JavaScript funcionando corretamente!");