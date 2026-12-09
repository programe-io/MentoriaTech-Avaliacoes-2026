
// FUNÇÃO DE CURTIR

function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    let curtidas = parseInt(
        contador.textContent.replace(/\D/g, "")
    );

    if (botao.classList.contains("curtido")) {

        curtidas--;

        botao.innerHTML = "♡";

        botao.classList.remove("curtido");

    } else {

        curtidas++;

        botao.innerHTML = "♥";

        botao.classList.add("curtido");

    }

    contador.textContent =
        curtidas.toLocaleString("pt-BR") + " curtidas";

}


// FUNÇÃO DE SEGUIR

let seguindo = false;

function seguir() {

    const botao = document.querySelector(".seguir");

    const mensagem = document.getElementById("seguindo");

    if (seguindo === false) {

        botao.innerHTML = "Seguindo ✓";

        mensagem.innerHTML =
            "Você está seguindo o Pooh! 🍯🐻💛";

        seguindo = true;

    } else {

        botao.innerHTML = "Seguir 💛";

        mensagem.innerHTML = "";

        seguindo = false;

    }

}
