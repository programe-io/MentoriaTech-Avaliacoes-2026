// script.js

// Pega o botão
const botao = document.querySelector("button");

// Quando clicar no botão, mostra um alerta
botao.addEventListener("click", function() {
    alert("Você clicou no botão! Parabéns, seu JS está funcionando!");
    });

    // Muda o título quando clicar no h1
    const titulo = document.querySelector("header h1");
    titulo.addEventListener("click", function() {
        titulo.textContent = "Você clicou no título!";
        });