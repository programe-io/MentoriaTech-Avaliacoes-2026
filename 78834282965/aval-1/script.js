document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Expandir e recolher o texto completo dos artigos
    const botoesLerMais = document.querySelectorAll('.ler-mais');

    botoesLerMais.forEach(botao => {
        botao.addEventListener('click', (event) => {
            event.preventDefault(); // Evita que a página pule para o topo
            
            const post = botao.closest('.post');
            const textoExtra = post.querySelector('.conteudo-extra');

            if (textoExtra) {
                const estaOculto = textoExtra.style.display === 'none' || textoExtra.style.display === '';
                
                if (estaOculto) {
                    textoExtra.style.display = 'block';
                    botao.textContent = 'Mostrar menos ↑';
                } else {
                    textoExtra.style.display = 'none';
                    botao.textContent = 'Ler artigo completo →';
                }
            }
        });
    });

    // 2. Filtrar posts pelas categorias da barra lateral
    const linksCategorias = document.querySelectorAll('aside .widget ul a');
    const todosPosts = document.querySelectorAll('.post');

    linksCategorias.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const categoriaSelecionada = link.textContent.trim();

            todosPosts.forEach(post => {
                const categoriaPost = post.getAttribute('data-categoria');

                if (categoriaSelecionada === 'Todas' || categoriaPost === categoriaSelecionada) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });

    // 3. Atualizar o ano automaticamente no rodapé
    const rodapeTexto = document.querySelector('footer p');
    if (rodapeTexto) {
        const anoAtual = new Date().getFullYear();
        rodapeTexto.innerHTML = `&copy; ${anoAtual} Meu Blog. Todos os direitos reservados.`;
    }
});