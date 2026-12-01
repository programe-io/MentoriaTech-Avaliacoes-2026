// Selecionando os elementos do HTML
const titulo = document.querySelector("h1");
const menuInicio = document.querySelector("nav a");

// Mensagem no console
console.log("MiniFeed iniciado com sucesso!");

// Alterando o título da página
titulo.textContent = "MiniFeed";

// Criando uma mensagem de boas-vindas
const mensagem = document.createElement("p");
mensagem.textContent = "Bem-vindo ao MiniFeed!";

// Adicionando a mensagem dentro do Main
const main = document.querySelector("main");
main.appendChild(mensagem);

// Ação ao clicar no menu Início
menuInicio.addEventListener("click", function(event) {
    event.preventDefault();
    alert("Você está na página inicial do MiniFeed!");
});