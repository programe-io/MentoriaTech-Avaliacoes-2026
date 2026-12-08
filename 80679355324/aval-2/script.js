
const botao = document.getElementById("btn");
const dica = document.getElementById("dica");

const dicas = [
    "Economize água todos os dias!",
        "Separe o lixo para reciclagem!",
            "Plante árvores e cuide das plantas!",
                "Evite desperdiçar energia!"
                ];

                let numero = 0;

                botao.addEventListener("click", function() {
                    dica.textContent = dicas[numero];

                        numero++;

                            if (numero >= dicas.length) {
                                    numero = 0;
                                        }
                                        });
                                        