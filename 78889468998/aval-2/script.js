
// Mensagem de boas-vindas
window.onload = function() {
    alert("Bem-vindo à página Aprendendo HTML!");
};

// Função para mostrar uma mensagem
function mostrarMensagem() {
    alert("HTML é a base da criação de páginas web!");
}

// Função para alterar o tema
function mudarTema() {
    document.body.classList.toggle("tema-escuro");
}

// Função para mostrar os conteúdos aprendidos
function mostrarConteudos() {
    alert(
        "Você aprendeu:\n" +
        "- Criar arquivos HTML\n" +
        "- Utilizar títulos e textos\n" +
        "- Criar listas\n" +
        "- Inserir links e imagens"
    );
}
