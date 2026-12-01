// Animação dos botões ao entrar na página

const links = document.querySelectorAll('.link');

links.forEach((link, index) => {
    link.style.opacity = '0';
        link.style.transform = 'translateY(15px)';

            setTimeout(() => {
                    link.style.transition = 'all 0.5s ease';
                            link.style.opacity = '1';
                                    link.style.transform = 'translateY(0)';
                                        }, 200 * (index + 1));
                                        });

                                        // Efeito ao clicar
                                        links.forEach(link => {
                                            link.addEventListener('click', () => {
                                                    link.style.transform = 'scale(0.97)';
                                                        });
                                                        });i