
/* =================================
   CLONE DO INSTAGRAM
      PARTE 1
         ================================= */

         // Selecionar o botão do menu
         const menuButton = document.querySelector('button');

         // Criar menu
         const menu = document.createElement('div');

         menu.innerHTML = `
             <p>Início</p>
                 <p>Perfil</p>
                     <p>Configurações</p>
                         <p>Sair</p>
                         `;

                         menu.style.display = 'none';
                         menu.style.position = 'absolute';
                         menu.style.right = '20px';
                         menu.style.top = '60px';
                         menu.style.background = '#ffffff';
                         menu.style.padding = '15px';
                         menu.style.border = '1px solid #dddddd';
                         menu.style.borderRadius = '8px';
                         menu.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
                         menu.style.lineHeight = '2';

                         document.body.appendChild(menu);

                         // Abrir e fechar menu
                         if (menuButton) {
                             menuButton.addEventListener('click', () => {
                                     menu.style.display =
                                                 menu.style.display === 'none' ? 'block' : 'none';
                                                     });
                                                     }

                                                     // Fechar menu ao clicar fora
                                                     document.addEventListener('click', (event) => {
                                                         if (
                                                                 menuButton &&
                                                                         !menuButton.contains(event.target) &&
                                                                                 !menu.contains(event.target)
                                                                                     ) {
                                                                                             menu.style.display = 'none';
                                                                                                 }
                                                                                                 });

                                                                                                 // Identificar os stories
                                                                                                 const stories = document.querySelectorAll('section > div > div');

                                                                                                 stories.forEach((story) => {
                                                                                                     story.style.cursor = 'pointer';

                                                                                                         story.addEventListener('click', () => {
                                                                                                                 const nome = story.querySelector('span');

                                                                                                                         if (nome) {
                                                                                                                                     alert('Você clicou no story de ' + nome.textContent);
                                                                                                                                             }
                                                                                                                                                 });
                                                                                                                                                 });
                                                                                                                                                 