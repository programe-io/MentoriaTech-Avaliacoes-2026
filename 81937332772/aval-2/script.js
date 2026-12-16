// Selecionando elementos
const botao = document.getElementById("meuBotao");
const paragrafo = document.getElementById("meuParagrafo");

// Função para mudar o texto
function mudarTexto() {
    paragrafo.textContent = "O texto foi alterado com JavaScript! 🎉";
    paragrafo.style.color = "#667eea";
}

// Função para contar cliques
let contador = 0;
function contarCliques() {
    contador++;
    alert(`Você clicou ${contador} vezes!`);
}

// Adicionando eventos
botao.addEventListener("click", mudarTexto);
botao.addEventListener("dblclick", contarCliques);