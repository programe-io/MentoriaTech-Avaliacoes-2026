let contador = 0;

const valor = document.getElementById('valor');
const diminuir = document.getElementById('diminuir');
const aumentar = document.getElementById('aumentar');
const reset = document.getElementById('reset');
const alternarTema = document.getElementById('alternarTema');
const corpo = document.body;

// Aumentar
aumentar.addEventListener('click', function() {
    contador++;
        valor.textContent = contador;
        });

        // Diminuir
        diminuir.addEventListener('click', function() {
            contador--;
                valor.textContent = contador;
                });

                // Zerar
                reset.addEventListener('click', function() {
                    contador = 0;
                        valor.textContent = contador;
                        });

                        // Alternar Tema
                        alternarTema.addEventListener('click', function() {
                            corpo.classList.toggle('escuro');
                                
                                    if (corpo.classList.contains('escuro')) {
                                            alternarTema.textContent = '☀️ Modo Claro';
                                                } else {
                                                        alternarTema.textContent = '🌙 Modo Escuro';
                                                            }
                                                            });
                                                            