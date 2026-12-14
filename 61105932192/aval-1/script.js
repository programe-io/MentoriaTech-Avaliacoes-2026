function publicar() {
        const titulo = document.getElementById('titulo').value.trim();
            const conteudo = document.getElementById('conteudo').value.trim();

                if (!titulo || !conteudo) {
                        alert('Preencha o título e o conteúdo!');
                                return;
                                    }

                                        const lista = document.getElementById('lista-posts');
                                            const artigo = document.createElement('article');

                                                artigo.className = 'post';

                                                    const h3 = document.createElement('h3');
                                                        h3.textContent = titulo;

                                                            const p = document.createElement('p');
                                                                p.textContent = conteudo;

                                                                    artigo.appendChild(h3);
                                                                        artigo.appendChild(p);

                                                                            lista.prepend(artigo);

                                                                                document.getElementById('titulo').value = '';
                                                                                    document.getElementById('conteudo').value = '';
                                                                                    }
}