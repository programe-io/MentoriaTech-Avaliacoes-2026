function publicar() {
        const status = document.getElementById('status').value.trim();

            if (!status) {
                    alert('Escreva alguma coisa!');
                            return;
                                }

                                    const feed = document.getElementById('feed');
                                        const post = document.createElement('article');

                                            post.className = 'post';

                                                const nome = document.createElement('h3');
                                                    nome.textContent = 'Maria';

                                                        const texto = document.createElement('p');
                                                            texto.textContent = status;

                                                                const botao = document.createElement('button');
                                                                    botao.textContent = 'Curtir ❤️';
                                                                        botao.onclick = function() {
                                                                                curtir(botao);
                                                                                    };

                                                                                        const curtidas = document.createElement('span');
                                                                                            curtidas.textContent = '0 curtidas';

                                                                                                post.append(nome, texto, botao, curtidas);
                                                                                                    feed.prepend(post);

                                                                                                        document.getElementById('status').value = '';
                                                                                                        }

                                                                                                        function curtir(botao) {
                                                                                                            const curtidas = botao.nextElementSibling;
                                                                                                                let numero = Number(curtidas.dataset.total || 0);

                                                                                                                    numero++;

                                                                                                                        curtidas.dataset.total = numero;
                                                                                                                            curtidas.textContent = numero + ' curtidas';
                                                                                                                            }
}