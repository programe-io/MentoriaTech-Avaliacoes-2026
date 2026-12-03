document.addEventListener('DOMContentLoaded', () => {
    // Interatividade para o botão de "Gostar" (Like) nas postagens
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const icon = button.querySelector('i');
            
            // Alterna entre coração vazio e coração preenchido a vermelho
            if (icon.classList.contains('bx-heart')) {
                icon.classList.remove('bx-heart', 'text-slate-900');
                icon.classList.add('bxs-heart', 'text-red-500');
            } else {
                icon.classList.remove('bxs-heart', 'text-red-500');
                icon.classList.add('bx-heart', 'text-slate-900');
            }
        });
    });
});