// 1. Preenche o Menu de Navegação
const nav = document.getElementById('menu-navegacao');
const linksMenu = ['Inicio', 'Pagina 2', 'Pagina 3', 'Pagina 4'];

linksMenu.forEach(texto => {
  const link = document.createElement('a');
    link.href = '#';
      link.textContent = texto;
        nav.appendChild(link);
        });

        // 2. Preenche as 3 imagens da Galeria na barra lateral
        const galeriaContainer = document.getElementById('galeria-container');

        for (let i = 0; i < 3; i++) {
          const imgBox = document.createElement('div');
            imgBox.className = 'fake-img img-gallery';
              imgBox.textContent = 'Imagem';
                galeriaContainer.appendChild(imgBox);
                }

                // 3. Dados e criação das Postagens principais
                const postagensContainer = document.getElementById('postagens-container');

                const postagens = [
                  {
                      titulo: 'TITULO DA POSTAGEM',
                          data: 'Jonathan, Jun 22, 2023',
                              resumo: 'Algum texto...',
                                  conteudo: 'Sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
                                    },
                                      {
                                          titulo: 'TITULO HEADING 2',
                                              data: 'Jonathan, Dec 7, 2017',
                                                  resumo: 'Algum texto...',
                                                      conteudo: 'Sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
                                                        }
                                                        ];

                                                        postagens.forEach(post => {
                                                          const article = document.createElement('article');
                                                            article.className = 'post';

                                                              article.innerHTML = `
                                                                  <h2>${post.titulo}</h2>
                                                                      <h5>${post.data}</h5>
                                                                          <div class="fake-img img-post">Imagem</div>
                                                                              <p>${post.resumo}</p>
                                                                                  <p>${post.conteudo}</p>
                                                                                    `;

                                                                                      postagensContainer.appendChild(article);
                                                                                      });