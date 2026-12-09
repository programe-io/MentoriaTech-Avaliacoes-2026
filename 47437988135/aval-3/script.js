// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
    });

    // Efeito de rolagem suave
    document.querySelectorAll('nav a').forEach(function(link) {
        link.addEventListener('click', function(event) {
                const destino = document.querySelector(
                            this.getAttribute('href')
                                    );

                                            if (destino) {
                                                        event.preventDefault();
                                                                    destino.scrollIntoView({
                                                                                    behavior: 'smooth'
                                                                                                });
                                                                                                        }
                                                                                                            });
                                                                                                            });

                                                                                                            // Mensagem ao clicar nas postagens
                                                                                                            document.querySelectorAll('.postagem').forEach(function(postagem) {
                                                                                                                postagem.addEventListener('click', function() {
                                                                                                                        const titulo = this.querySelector('h3').textContent;
                                                                                                                                alert("Você selecionou: " + titulo);
                                                                                                                                    });
                                                                                                                                    });

                                                                                                                                    // Atualização automática do ano
                                                                                                                                    const rodape = document.querySelector('footer');

                                                                                                                                    if (rodape) {
                                                                                                                                        rodape.innerHTML = rodape.innerHTML.replace(
                                                                                                                                                '2026',
                                                                                                                                                        new Date().getFullYear()
                                                                                                                                                            );
                                                                                                                                                            }