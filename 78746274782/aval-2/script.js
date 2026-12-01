// Função interativa para curtir posts
function curtir(botao) {
    const spanContador = botao.querySelector('span');
        let contadorAtual = parseInt(spanContador.textContent);
            
                // Verifica se já curtiu (simples alternância de estado)
                    if (botao.classList.contains('curtido')) {
                            contadorAtual--;
                                    botao.classList.remove('curtido');
                                            botao.style.color = 'inherit';
                                                } else {
                                                        contadorAtual++;
                                                                botao.classList.add('curtido');
                                                                        botao.style.color = '#ff4757';
                                                                            }
                                                                                
                                                                                    spanContador.textContent = contadorAtual;
                                                                                    }

                                                                                    // Ação ao clicar no botão da matéria principal
                                                                                    function lerNoticia(titulo) {
                                                                                        alert(`Você clicou para ler a matéria principal: "${titulo}". Aqui abriria a página completa da notícia!`);
                                                                                        }

                                                                                        // Simulação de cadastro na newsletter
                                                                                        function inscrever(evento) {
                                                                                            evento.preventDefault();
                                                                                                const email = document.getElementById('email-input').value;
                                                                                                    if (email) {
                                                                                                            alert(`Obrigado por se inscrever, ${email}! Você receberá nossas novidades em breve.`);
                                                                                                                    document.getElementById('email-input').value = '';
                                                                                                                        }
                                                                                                                        }