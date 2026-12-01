// 1. Alternar entre Modo Claro e Modo Escuro
const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
                btnTema.textContent = '☀️ Modo Claro';
                    } else {
                            btnTema.textContent = '🌙 Modo Escuro';
                                }
                                });

                                // 2. Expandir ou recolher o conteúdo extra dos posts ("Ler mais")
                                const botoesLerMais = document.querySelectorAll('.btn-ler-mais');

                                botoesLerMais.forEach((botao) => {
                                    botao.addEventListener('click', () => {
                                            const post = botao.parentElement;
                                                    const textoExtra = post.querySelector('.texto-extra');

                                                            textoExtra.classList.toggle('oculto');

                                                                    if (textoExtra.classList.contains('oculto')) {
                                                                                botao.textContent = 'Ler mais';
                                                                                        } else {
                                                                                                    botao.textContent = 'Ler menos';
                                                                                                            }
                                                                                                                });
                                                                                                                });
                                                                                                                