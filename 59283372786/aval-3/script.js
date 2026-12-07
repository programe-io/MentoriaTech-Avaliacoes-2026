let seguindo = false;

function seguir() {
    const botao = document.querySelector("button");

        if (seguindo === false) {
                seguindo = true;
                        botao.innerText = "Seguindo";
                                botao.style.background = "#777";
                                        alert("Você começou a seguir José Karlos! ⚽");
                                            } else {
                                                    seguindo = false;
                                                            botao.innerText = "Seguir";
                                                                    botao.style.background = "#3897f0";
                                                                            alert("Você deixou de seguir José Karlos!");
                                                                                }
                                                                                }