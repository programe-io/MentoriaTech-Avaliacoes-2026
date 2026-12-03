
// Selecionar elementos
const botaoPublicar = document.querySelector(".new-post button");
const campoUsuario = document.querySelector(".new-post strong");

// Criar campo de texto
const campoTexto = document.createElement("textarea");

campoTexto.placeholder = "O que você está pensando?";
campoTexto.classList.add("campo-publicacao");

document.querySelector(".new-post").insertBefore(
    campoTexto,
    botaoPublicar
);

// Função para publicar
botaoPublicar.addEventListener("click", function() {

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.classList.add("post");

    novaPostagem.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar">J</div>
                <div>
                    <strong>${campoUsuario.textContent}</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>
        </div>

        <div class="post-text"></div>

        <div class="post-actions">
            <button class="curtir">Curtir</button>
            <button class="comentar">Comentar</button>
        </div>
    `;

    novaPostagem.querySelector(".post-text").textContent = texto;

    document.querySelector("main").insertBefore(
        novaPostagem,
        document.querySelector(".new-post").nextElementSibling
    );

    campoTexto.value = "";

});

// Curtir e comentar
document.querySelector("main").addEventListener("click", function(event) {

    if (event.target.classList.contains("curtir")) {

        if (event.target.textContent === "Curtir") {
            event.target.textContent = "Curtido!";
            event.target.style.backgroundColor = "green";
        } else {
            event.target.textContent = "Curtir";
            event.target.style.backgroundColor = "#1877f2";
        }
    }

    if (event.target.classList.contains("comentar")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário enviado: " + comentario);
        }
    }

});

console.log("Mini Feed iniciado com sucesso!");