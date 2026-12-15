document.addEventListener('DOMContentLoaded', () => {
        // 1. Rolagem suave ao clicar nos links do sumário
            const linksSumario = document.querySelectorAll('.sumario a');

                linksSumario.forEach(link => {
                        link.addEventListener('click', (evento) => {
                                    const idDestino = link.getAttribute('href');
                                                const secaoDestino = document.querySelector(idDestino);

                                                            if (secaoDestino) {
                                                                            evento.preventDefault();
                                                                                            secaoDestino.scrollIntoView({
                                                                                                                behavior: 'smooth',
                                                                                                                                    block: 'start'
                                                                                                                                                    });
                                                                                                                                                                } else {
                                                                                                                                                                                evento.preventDefault();
                                                                                                                                                                                                alert('Esta seção ainda será adicionada nas próximas páginas!');
                                                                                                                                                                                                            }
                                                                                                                                                                                                                    });
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                            // 2. Alternar entre Modo Claro e Modo Escuro
                                                                                                                                                                                                                                const btnTema = document.getElementById('btn-tema');
                                                                                                                                                                                                                                    
                                                                                                                                                                                                                                        btnTema.addEventListener('click', () => {
                                                                                                                                                                                                                                                document.body.classList.toggle('modo-escuro');
                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                if (document.body.classList.contains('modo-escuro')) {
                                                                                                                                                                                                                                                                            btnTema.textContent = 'Alternar Modo Claro';
                                                                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                                                                                btnTema.textContent = 'Alternar Modo Escuro';
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                            
})