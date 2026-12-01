// Exemplo de código JavaScript para interatividade no Mini Feed Social

// Seleciona o botão de curtir (exemplo)
const botaoCurtir = document.querySelector('.btn-curtir');

if (botaoCurtir) {
    botaoCurtir.addEventListener('click', function() {
        // Alterna a classe 'ativo' ou altera o texto ao curtir
        botaoCurtir.classList.toggle('ativo');
        
        if (botaoCurtir.classList.contains('ativo')) {
            botaoCurtir.textContent = 'Curtido ❤️';
        } else {
            botaoCurtir.textContent = 'Curtir 🤍';
        }
    });
}