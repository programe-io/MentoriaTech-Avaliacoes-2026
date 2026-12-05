
function curtir(botao) {
    let contador = botao.querySelector("span");

    let numero = Number(contador.textContent);

    numero++;

    contador.textContent = numero;
}

function criarPost() {

    let nome = document.getElementById("nome").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();
    let foto = document.getElementById("foto").value.trim();

    if (nome === "" || mensagem === "") {
        alert("Preencha seu nome e sua mensagem!");
        return;
    }

    let post = document.createElement("article");
    post.className = "post";

    let titulo = document.createElement("h3");
    titulo.textContent = nome + " 💜";

    let texto = document.createElement("p");
    texto.textContent = mensagem;

    let botao = document.createElement("button");
    botao.innerHTML = '❤️ Curtir <span>0</span>';

    botao.onclick = function() {
        curtir(botao);
    };

    post.appendChild(titulo);
    post.appendChild(texto);

    if (foto !== "") {
        try {
            let url = new URL(foto);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

            let imagem = document.createElement("img");
            imagem.src = url.href;
            imagem.alt = "Foto da publicação";

            post.appendChild(imagem);
        } catch {
            alert("Digite um link de imagem válido!");
            return;
        }
    }

    post.appendChild(botao);

    let feed = document.getElementById("lista-posts");

    feed.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
    document.getElementById("foto").value = "";

    alert("Post publicado com sucesso! 💜");
}



