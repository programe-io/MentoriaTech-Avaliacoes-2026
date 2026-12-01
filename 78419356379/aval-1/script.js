document.addEventListener('DOMContentLoaded', () => {
        // 1. Alternar Modo Claro / Modo Escuro
            const btnTema = document.getElementById('btn-tema');
                const corpo = document.body;

                    btnTema.addEventListener('click', () => {
                            corpo.classList.toggle('dark-mode');

                                    if (corpo.classList.contains('dark-mode')) {
                                                btnTema.textContent = '☀️ Modo Claro';
                                                        } else {
                                                                    btnTema.textContent = '🌙 Modo Escuro';
                                                                            }
                                                                                });

                                                                                    // 2. Destacar o item ativo no sumário conforme a rolagem da página
                                                                                        const secoes = document.querySelectorAll('.post');
                                                                                            const linksSumario = document.querySelectorAll('.sumario a');

                                                                                                window.addEventListener('scroll', () => {
                                                                                                        let secaoAtual = '';

                                                                                                                secoes.forEach(secao => {
                                                                                                                            const topoSecao = secao.offsetTop;
                                                                                                                                        if (window.scrollY >= topoSecao - 120) {
                                                                                                                                                        secaoAtual = secao.getAttribute('id');
                                                                                                                                                                    }
                                                                                                                                                                            });

                                                                                                                                                                                    linksSumario.forEach(link => {
                                                                                                                                                                                                link.classList.remove('ativo');
                                                                                                                                                                                                            if (link.getAttribute('href') === `#${secaoAtual}`) {
                                                                                                                                                                                                                            link.classList.add('ativo');
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    
})