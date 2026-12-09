let publicacoes = JSON.parse(
    localStorage.getItem("publicacoes")
) || [];

function salvar() {
    localStorage.setItem(
        "publicacoes",
        JSON.stringify(publicacoes)
    );
}

function mostrarPublicacoes() {
    const feed = document.getElementById("publicacoes");

    feed.innerHTML = "";

    publicacoes.forEach((post, index) => {
        feed.innerHTML += `
            <div class="post">
                <h3>👤 ${post.autor}</h3>
                <p>${post.texto}</p>

                <div class="acoes">
                 <button onclick="curtir(${index})">
                    ❤️ ${post.curtidas}
                 </button>

                 <button class="btn-excluir"
                 onclick="excluir(${index})">
                 🗑️ Excluir
                 </button>
                </div>
                <div class="comentarios">
                    <h4>Comentários</h4>

                    <div class="lista-comentarios">
                        ${post.comentarios.map(c =>
                            `<p><b>${c.autor}:</b> ${c.texto}</p>`
                        ).join("")}
                    </div>

                    <input
                        id="comentario-${index}"
                        placeholder="Escreva um comentário..."
                    >

                    <button onclick="comentar(${index})">
                        Enviar
                    </button>
                </div>
            </div>
        `;
    });
}

function publicar() {
    const campo = document.getElementById("textoPost");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    publicacoes.unshift({
        autor: "Arthur",
        texto: texto,
        curtidas: 0,
        comentarios: []
    });

    campo.value = "";

    salvar();
    mostrarPublicacoes();
}

function curtir(index) {
    publicacoes[index].curtidas++;

    salvar();
    mostrarPublicacoes();
}

function comentar(index) {
    const campo = document.getElementById(
        `comentario-${index}`
    );

    const texto = campo.value.trim();

    if (texto === "") return;

    publicacoes[index].comentarios.push({
        autor: "Arthur",
        texto: texto
    });

    salvar();
    mostrarPublicacoes();
}

mostrarPublicacoes();

function excluir(index) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir esta publicação?"
    );

    if (!confirmar) return;

    publicacoes.splice(index, 1);

    salvar();
    mostrarPublicacoes();
}