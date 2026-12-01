2. Arquivo CSS (`style.css`)
Complementa o Tailwind CSS com utilitários personalizados para esconder a barra de rolagem horizontal nos stories e suavizar animações de clique.

```css
/* Esconde a barra de rolagem horizontal nos Stories mantendo o scroll */
.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

/* Animação sutil ao curtir uma postagem */
@keyframes pulseHeart {
    0% { transform: scale(1); }
    50% { transform: scale(1.25); }
    100% { transform: scale(1); }
}

.animar-curtida {
    animation: pulseHeart 0.25s ease-in-out;
}