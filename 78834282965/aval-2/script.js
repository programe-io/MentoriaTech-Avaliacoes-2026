document.addEventListener('DOMContentLoaded', () => {
    // 1. Expandir e recolher artigos
    const botoesLerMais = document.querySelectorAll('.ler-mais');

    botoesLerMais.forEach(botao => {
        botao.addEventListener('click', (event) => {
            event.preventDefault();
            const post = botao.closest('.post');
            const textoExtra = post.querySelector('.conteudo-extra');

            if (textoExtra) {
                const estaOculto = textoExtra.style.display === 'none' || textoExtra.style.display === '';
                textoExtra.style.display = estaOculto ? 'block' : 'none';
                botao.textContent = estaOculto ? 'Mostrar menos ↑' : 'Ler artigo completo →';
            }
        });
    });

    // 2. Filtro por categorias com destaque visual
    const linksCategorias = document.querySelectorAll('.lista-categorias a');
    const todosPosts = document.querySelectorAll('.post');

    linksCategorias.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            linksCategorias.forEach(item => item.classList.remove('categoria-ativa'));
            link.classList.add('categoria-ativa');

            const categoriaSelecionada = link.textContent.trim();

            todosPosts.forEach(post => {
                const categoriaPost = post.getAttribute('data-categoria');
                post.style.display = (categoriaSelecionada === 'Todas' || categoriaPost === categoriaSelecionada)
                    ? 'block'
                    : 'none';
            });
        });
    });

    // 3. Atualização automática do ano no rodapé
    const rodapeTexto = document.querySelector('footer p');
    if (rodapeTexto) {
        const anoAtual = new Date().getFullYear();
        rodapeTexto.innerHTML = `&copy; ${anoAtual} Meu Blog. Todos os direitos reservados.`;
    }
});