
/* ===================================
   INTERAÇÕES DA PARTE 2
=================================== */

// Selecionar capítulos da segunda parte
const capitulosParte2 = document.querySelectorAll(
    ".capitulos-parte2 .capitulo"
);

// Observar os capítulos durante a rolagem
const observadorParte2 = new IntersectionObserver(
    function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }

        });

    },
    {
        threshold: 0.1
    }
);

// Ativar observação
capitulosParte2.forEach(function (capitulo) {
    observadorParte2.observe(capitulo);
});

console.log("Meu Blog - Parte 2 carregada com sucesso!");
