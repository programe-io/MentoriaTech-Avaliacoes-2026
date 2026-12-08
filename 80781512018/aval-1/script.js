
let luzesLigadas = false;

function acenderLuz() {

    luzesLigadas = !luzesLigadas;

        let cor = luzesLigadas ? "yellow" : "gray";

            document.getElementById("janela1").style.background = cor;

                document.getElementById("janela2").style.background = cor;

                }
                