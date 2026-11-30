
function comprarIngresso() {
    alert("Obrigado pelo interesse! Entre em contato para garantir seu ingresso.");
}

// Mensagem de boas-vindas
window.onload = function() {
    console.log("Bem-vindo ao Bloco Masculino!");
};

// Efeito de rolagem suave
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();

        const destino = document.querySelector(
            this.getAttribute('href')
        );

        destino.scrollIntoView({
            behavior: 'smooth'
        });
    });
});
