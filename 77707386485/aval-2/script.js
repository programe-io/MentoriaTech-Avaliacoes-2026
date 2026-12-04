const botaoPostar = document.getElementById('botaoPostar');
const textoPost = document.getElementById('textoPost');
const feed = document.getElementById('feed');

botaoPostar.addEventListener('click', () => {
    const conteudo = textoPost.value.trim();
        if (conteudo === '') return alert('Escreva algo para postar!');

            const divPost = document.createElement('div');
                divPost.classList.add('post');

                    divPost.innerHTML = `
                            <strong>Usuário</strong>
                                    <p class="textoPost">${conteudo}</p>
                                            <div class="botoes">
                                                        <button class="curtir">❤️ Curtir (0)</button>
                                                                    <button class="apagar">🗑️ Apagar</button>
                                                                            </div>
                                                                                `;

                                                                                    feed.prepend(divPost);
                                                                                        textoPost.value = '';

                                                                                            const botaoCurtir = divPost.querySelector('.curtir');
                                                                                                let curtidas = 0;
                                                                                                    botaoCurtir.addEventListener('click', () => {
                                                                                                            curtidas++;
                                                                                                                    botaoCurtir.innerText = `❤️ Curtir (${curtidas})`;
                                                                                                                        });

                                                                                                                            divPost.querySelector('.apagar').addEventListener('click', () => {
                                                                                                                                    divPost.remove();
                                                                                                                                        });
                                                                                                                                        });
const botaoPostar = document.getElementById('botaoPostar');
const textoPost = document.getElementById('textoPost');
const feed = document.getElementById('feed');

botaoPostar.addEventListener('click', () => {
    const conteudo = textoPost.value.trim();
        if (conteudo === '') return alert('Escreva algo para postar!');

            const divPost = document.createElement('div');
                divPost.classList.add('post');

                    divPost.innerHTML = `
                            <strong>Usuário</strong>
                                    <p class="textoPost">${conteudo}</p>
                                            <div class="botoes">
                                                        <button class="curtir">❤️ Curtir (0)</button>
                                                                    <button class="apagar">🗑️ Apagar</button>
                                                                            </div>
                                                                                `;

                                                                                    feed.prepend(divPost);
                                                                                        textoPost.value = '';

                                                                                            const botaoCurtir = divPost.querySelector('.curtir');
                                                                                                let curtidas = 0;
                                                                                                    botaoCurtir.addEventListener('click', () => {
                                                                                                            curtidas++;
                                                                                                                    botaoCurtir.innerText = `❤️ Curtir (${curtidas})`;
                                                                                                                        });

                                                                                                                            divPost.querySelector('.apagar').addEventListener('click', () => {
                                                                                                                                    divPost.remove();
                                                                                                                                        });
                                                                                                                                        });
                                                                                                                                        