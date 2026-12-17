
// LISTA DE PUBLICAÇÕES
let publicacoes = [
    {
        usuario: "meu_usuario",
        foto: "https://picsum.photos/600/400?random=1",
        legenda: "Aproveitando o dia! 📸",
        curtidas: 120
    },
    {
        usuario: "meu_usuario",
        foto: "https://picsum.photos/600/400?random=2",
        legenda: "Momentos especiais! ❤️",
        curtidas: 85
    }
];

// MOSTRAR PUBLICAÇÕES
function mostrarPublicacoes() {
    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    publicacoes.forEach((post, indice) => {
        feed.innerHTML += `
            <div class="publicacao">

                <h3>${post.usuario}</h3>

                <img src="${post.foto}" width="100%">

                <div class="acoes">

                    <button onclick="curtir(${indice})">
                        ❤️ Curtir
                    </button>

                    <button onclick="comentar(${indice})">
                        💬 Comentar
                    </button>

                    <button onclick="excluir(${indice})">
                        🗑 Excluir
                    </button>

                </div>

                <p><strong>${post.curtidas}</strong> curtidas</p>

                <p>
                    <strong>${post.usuario}</strong>
                    ${post.legenda}
                </p>

            </div>
        `;
    });
}

// CURTIR PUBLICAÇÃO
function curtir(indice) {
    publicacoes[indice].curtidas++;
    mostrarPublicacoes();
}

// COMENTAR PUBLICAÇÃO
function comentar(indice) {
    let comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário adicionado: " + comentario);
    }
}

// EXCLUIR PUBLICAÇÃO
function excluir(indice) {
    publicacoes.splice(indice, 1);
    mostrarPublicacoes();
}

// CRIAR PUBLICAÇÃO
function publicar() {
    let legenda = document.getElementById("legenda").value;
    let foto = document.getElementById("foto").value;

    if (legenda.trim() === "" || foto.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    publicacoes.unshift({
        usuario: "meu_usuario",
        foto: foto,
        legenda: legenda,
        curtidas: 0
    });

    document.getElementById("legenda").value = "";
    document.getElementById("foto").value = "";

    mostrarPublicacoes();

    alert("Publicação realizada!");
}

// INICIAR INSTAGRAM
mostrarPublicacoes();
