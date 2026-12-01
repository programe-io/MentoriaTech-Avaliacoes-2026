const botao = document.getElementById('meuBotao');
const mensagem = document.getElementById('mensagem');
let mensagemVisivel = false;

botao.addEventListener('click', function() {
    mensagemVisivel = !mensagemVisivel;
        
            if (mensagemVisivel) {
                    mensagem.classList.add('mensagem-visivel');
                            botao.textContent = 'Ocultar Mensagem';
                                    botao.style.background = '#00b894';
                                        } else {
                                                mensagem.classList.remove('mensagem-visivel');
                                                        botao.textContent = 'Clique Aqui!';
                                                                botao.style.background = '#667eea';
                                                                    }
                                                                    });
                                                                    