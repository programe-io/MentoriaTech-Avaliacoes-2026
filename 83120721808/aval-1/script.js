
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo ao meu blog pessoal!");
});

// Botão para mostrar informações
function mostrarInformacoes() {
    const mensagem = document.getElementById("informacoes");

    mensagem.innerHTML = `
        <h3>Minhas informações</h3>
        <p>Nome: João Vitor</p>
        <p>Idade: 18 anos</p>
        <p>Obrigado por conhecer meu blog!</p>
    `;
}

// Atualizar ano automaticamente
document.getElementById("ano").textContent =
    new Date().getFullYear();
