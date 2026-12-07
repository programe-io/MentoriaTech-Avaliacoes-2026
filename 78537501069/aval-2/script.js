// Mostrar/ocultar mensagem
function mostrarMensagem() {
    const msg = document.getElementById('mensagem');
        msg.style.display = msg.style.display === 'block' ? 'none' : 'block';
        }

        // Efeito de corações flutuantes ao clicar na tela
        document.addEventListener('click', function(e) {
            const coracao = document.createElement('span');
                coracao.innerHTML = '❤️';
                    coracao.classList.add('coracao');
                        coracao.style.left = e.pageX + 'px';
                            coracao.style.top = e.pageY + 'px';
                                document.body.appendChild(coracao);
                                    
                                        setTimeout(() => coracao.remove(), 3000);
                                        });
                                        