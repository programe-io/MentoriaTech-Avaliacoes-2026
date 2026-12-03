document.addEventListener('DOMContentLoaded', () => {
    // 1. Botão de Modo Escuro (Dark Mode) criado dinamicamente no menu
    const nav = document.querySelector('nav');
    const themeButton = document.createElement('button');
    themeButton.textContent = '🌙 Tema Escuro';
    themeButton.setAttribute('aria-label', 'Alternar tema claro e escuro');
    themeButton.style.padding = '0.4rem 0.8rem';
    themeButton.style.fontSize = '0.85rem';
    nav.appendChild(themeButton);

    // Verifica se o usuário já tinha escolhido o tema escuro antes
    if (localStorage.getItem('tema') === 'escuro') {
        document.body.classList.add('dark-mode');
        themeButton.textContent = '☀️ Tema Claro';
    }

    // Alterna o tema ao clicar no botão
    themeButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');

        themeButton.textContent = isDark ? '☀️ Tema Claro' : '🌙 Tema Escuro';
        localStorage.setItem('tema', isDark ? 'escuro' : 'claro');
    });

    // 2. Interatividade do Formulário de Contato
    const form = document.querySelector('#contato form');
    if (form) {
        form.addEventListener('submit', (evento) => {
            evento.preventDefault(); // Evita o recarregamento da página

            const nome = document.querySelector('#nome').value.trim();
            const email = document.querySelector('#email').value.trim();

            // Cria ou atualiza uma mensagem de feedback abaixo do formulário
            let feedback = document.querySelector('#feedback-form');
            if (!feedback) {
                feedback = document.createElement('p');
                feedback.id = 'feedback-form';
                feedback.style.marginTop = '1rem';
                feedback.style.fontWeight = '600';
                feedback.style.color = '#16a34a';
                form.appendChild(feedback);
            }

            feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi recebida. Entrarei em contato pelo e-mail ${email} em breve.`;
            form.reset(); // Limpa os campos após o envio
        });
    }
});
