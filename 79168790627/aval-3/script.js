
function mover(direcao) {

    let status = document.getElementById("status");

    switch (direcao) {

        case "frente":
            status.innerText = "Status: Movendo para frente ⬆️";
            break;

        case "tras":
            status.innerText = "Status: Movendo para trás ⬇️";
            break;

        case "esquerda":
            status.innerText = "Status: Virando à esquerda ⬅️";
            break;

        case "direita":
            status.innerText = "Status: Virando à direita ➡️";
            break;

        case "parar":
            status.innerText = "Status: Carrinho parado ⏹️";
            break;
    }

    console.log("Comando enviado:", direcao);
}
