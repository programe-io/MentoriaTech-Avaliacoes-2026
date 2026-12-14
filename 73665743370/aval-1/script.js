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
                                                    artigo.innerHTML = `<h3>${titulo}</h3><p>${conteudo}</p>`;

                                                        lista.prepend(artigo);
                                                            document.getElementById('titulo').value = '';
                                                                document.getElementById('conteudo').value = '';
                                                                }
}