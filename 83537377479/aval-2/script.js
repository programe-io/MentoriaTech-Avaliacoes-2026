// Aguarda o carregamento completo do HTML antes de rodar o código
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. FUNCIONALIDADE "CONTINUAR LENDO" (Expandir/Recolher texto completo)
    const botoesLeiaMais = document.querySelectorAll('.btn-leia-mais');

    botoesLeiaMais.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            evento.preventDefault(); // Evita que a página pule para o topo
            
            const post = botao.closest('.post');
            const textoExtra = post.querySelector('.texto-completo');

            if (textoExtra.style.display === 'none' || textoExtra.style.display === '') {
                textoExtra.style.display = 'block';
                botao.textContent = 'Mostrar menos';
            } else {
                textoExtra.style.display = 'none';
                botao.textContent = 'Continuar lendo';
            }
        });
    });

    // 2. FILTRO POR CATEGORIA NA BARRA LATERAL
    const linksCategorias = document.querySelectorAll('.filtro-categoria');
    const todosPosts = document.querySelectorAll('.post');

    linksCategorias.forEach(link => {
        link.addEventListener('click', (evento) => {
            evento.preventDefault();
            const categoriaSelecionada = link.getAttribute('data-categoria');

            todosPosts.forEach(post => {
                const categoriaPost = post.getAttribute('data-categoria');
                
                if (categoriaSelecionada === 'todos' || categoriaPost === categoriaSelecionada) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });

    // 3. ATUALIZA O ANO DO RODAPÉ AUTOMATICAMENTE
    const spanAno = document.getElementById('ano-atual');
    if (spanAno) {
        spanAno.textContent = new Date().getFullYear();
    }
});
