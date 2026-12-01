
function curtir(botao) {
    const post = botao.parentElement;
    const contador = post.querySelector("span");

    let curtidas = Number(contador.dataset.curtidas || 0);

    if (botao.classList.contains("curtido")) {
        curtidas--;
        botao.classList.remove("curtido");
        botao.innerHTML = "♡ Curtir";
    } else {
        curtidas++;
        botao.classList.add("curtido");
        botao.innerHTML = "♥ Curtido";
    }

    contador.dataset.curtidas = curtidas;
    contador.textContent = curtidas + " curtidas";
}

let seguindo = false;

function seguir() {
    const seguidores = document.getElementById("seguidores");
    const botao = document.querySelector(".perfil button");

    seguindo = !seguindo;

    if (seguindo) {
        botao.textContent = "Seguindo ✓";
        seguidores.textContent = "12.501 seguidores";
    } else {
        botao.textContent = "Seguir";
        seguidores.textContent = "12.5K seguidores";
    }
}
