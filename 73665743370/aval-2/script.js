function postar() {
        const usuario = document.getElementById('usuario').value.trim() || 'Anônimo';
            const mensagem = document.getElementById('mensagem').value.trim();

                if (!mensagem) return;

                    const feed = document.getElementById('feed');
                        const card = document.createElement('div');
                            card.className = 'card';

                                card.innerHTML = `
                                        <strong>@${usuario}</strong>
                                                <p>${mensagem}</p>
                                                        <button class="btn-like" onclick="curtir(this)">Curtir (0)</button>
                                                            `;

                                                                feed.prepend(card);
                                                                    document.getElementById('mensagem').value = '';
                                                                    }

                                                                    function curtir(botao) {
                                                                        let atual = parseInt(botao.innerText.match(/\d+/)[0]);
                                                                            atual++;
                                                                                botao.innerText = `Curtir (${atual})`;
                                                                                }
}