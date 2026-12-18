
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

let quantidadeTentativas = 0;

const campo = document.getElementById("palpite");
const verificar = document.getElementById("verificar");
const resultado = document.getElementById("resultado");
const tentativas = document.getElementById("tentativas");
const reiniciar = document.getElementById("reiniciar");

verificar.addEventListener("click", conferir);

function conferir() {

    const numero = Number(campo.value);

        if (campo.value.trim() === "" ||
                !Number.isInteger(numero) ||
                        numero < 1 || numero > 100) {

                                resultado.textContent =
                                            "Digite um número inteiro entre 1 e 100!";

                                                    return;
                                                        }

                                                            quantidadeTentativas++;

                                                                tentativas.textContent =
                                                                        "Tentativas: " + quantidadeTentativas;

                                                                            if (numero === numeroSecreto) {

                                                                                    resultado.textContent =
                                                                                                "🎉 Parabéns! Você acertou!";

                                                                                                        verificar.disabled = true;

                                                                                                            } else if (numero < numeroSecreto) {

                                                                                                                    resultado.textContent =
                                                                                                                                "⬆️ Tente um número maior!";

                                                                                                                                    } else {

                                                                                                                                            resultado.textContent =
                                                                                                                                                        "⬇️ Tente um número menor!";
                                                                                                                                                            }

                                                                                                                                                                campo.value = "";
                                                                                                                                                                    campo.focus();
                                                                                                                                                                    }

                                                                                                                                                                    reiniciar.addEventListener("click", function() {

                                                                                                                                                                        numeroSecreto = Math.floor(Math.random() * 100) + 1;

                                                                                                                                                                            quantidadeTentativas = 0;

                                                                                                                                                                                tentativas.textContent = "Tentativas: 0";

                                                                                                                                                                                    resultado.textContent = "Boa sorte!";

                                                                                                                                                                                        verificar.disabled = false;

                                                                                                                                                                                            campo.value = "";
                                                                                                                                                                                                campo.focus();

                                                                                                                                                                                                });
                                                                                                                                                                                                