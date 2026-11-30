// Exibe uma mensagem de boas-vindas ao carregar
alert("Olá! O JavaScript está funcionando!");

// Altera o texto do título principal da página (se houver uma tag <h1>)
const titulo = document.querySelector("h1");

if (titulo) {
  titulo.textContent = "Título alterado com JavaScript!";
    titulo.style.color = "#4CAF50"; // Muda a cor para verde
    }
    