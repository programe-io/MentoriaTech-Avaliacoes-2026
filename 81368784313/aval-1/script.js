// 1. Destacar o link ativo no menu de navegação
const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
    link.addEventListener('click', function() {
            links.forEach(item => item.classList.remove('ativo'));
                    this.classList.add('ativo');
                        });
                        });

                        // 2. Sistema de curtidas nos posts
                        function curtirPost(botao) {
                            const spanContador = botao.querySelector('span');
                                let curtidas = parseInt(spanContador.textContent);
                                    curtidas++;
                                        spanContador.textContent = curtidas;
                                            
                                                botao.style.backgroundColor = '#38bdf8';
                                                    botao.style.color = '#fff';
                                                    }

                                                    // 3. Envio do formulário de newsletter
                                                    const form = document.getElementById('form-newsletter');
                                                    const msgSucesso = document.getElementById('msg-sucesso');

                                                    form.addEventListener('submit', function(evento) {
                                                        evento.preventDefault(); // Evita recarregar a página
                                                            const email = document.getElementById('email').value;
                                                                
                                                                    msgSucesso.textContent = `Obrigado! O e-mail ${email} foi cadastrado.`;
                                                                        msgSucesso.style.color = '#10b981';
                                                                            msgSucesso.style.fontSize = '0.9rem';
                                                                                msgSucesso.style.marginTop = '8px';
                                                                                    
                                                                                        form.reset();
                                                                                        });
                                                                                        