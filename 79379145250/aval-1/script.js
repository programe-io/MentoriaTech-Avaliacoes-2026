document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Botão "Ler artigo completo" / "Mostrar menos"
    const botoesLeiaMais = document.querySelectorAll('.btn-leia-mais');

    botoesLeiaMais.forEach((botao) => {
        botao.addEventListener('click', (evento) => {
            evento.preventDefault(); // Evita que a página salte para o topo
            
            const post = botao.closest('.post');
            const textoCompleto = post.querySelector('.texto-completo');

            if (textoCompleto.style.display === 'none' || textoCompleto.style.display === '') {
                textoCompleto.style.display = 'block';
                botao.textContent = 'Mostrar menos';
            } else {
                textoCompleto.style.display = 'none';
                botao.textContent = 'Ler artigo completo';
            }
        });
    });

    // 2. Filtro de Categorias na Barra Lateral
    const linksCategorias = document.querySelectorAll('.filtro-categoria');
    const todosPosts = document.querySelectorAll('.post');

    linksCategorias.forEach((link) => {
        link.addEventListener('click', (evento) => {
            evento.preventDefault();
            const categoriaSelecionada = link.getAttribute('data-categoria');

            todosPosts.forEach((post) => {
                const categoriaPost = post.getAttribute('data-categoria');
                
                if (categoriaSelecionada === 'todas' || categoriaPost === categoriaSelecionada) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });

    // 3. Alternar Modo Escuro (Dark Mode)
    const botaoTema = document.getElementById('btn-tema');
    
    if (botaoTema) {
        botaoTema.addEventListener('click', () => {
            document.body.classList.toggle('modo-escuro');
            
            if (document.body.classList.contains('modo-escuro')) {
                botaoTema.textContent = '☀️ Modo Claro';
            } else {
                botaoTema.textContent = '🌙 Modo Escuro';
            }
        });
    }
});