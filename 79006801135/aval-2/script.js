
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const foto = document.getElementById("foto").value.trim();

    if (!nome || !mensagem) {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = nome + " 🥋";

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    post.append(titulo, texto);

    if (foto) {
        try {
            const url = new URL(foto);

            if (url.protocol !== "https:" && url.protocol !== "http:") {
                throw new Error("URL inválida");
            }

            const imagem = document.createElement("img");
            imagem.src = url.href;
            imagem.alt = "Foto da publicação";
            imagem.onerror = () => imagem.remove();

            post.appendChild(imagem);
        } catch {
            alert("O link da foto é inválido.");
            return;
        }
    }

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "❤️ Curtir 0";
    curtirBtn.onclick = () => curtir(curtirBtn);

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬 Comentar";
    comentarBtn.onclick = () => comentar(post);

    acoes.append(curtirBtn, comentarBtn);

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(acoes, comentarios);

    document.getElementById("listaPosts").prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";
    document.getElementById("foto").value = "";
}

function curtir(botao) {
    let numero = Number(botao.textContent.match(/\d+/)[0]);
    numero++;
    botao.textContent = "❤️ Curtir " + numero;
}

function comentar(post) {
    const texto = prompt("Escreva seu comentário:");

    if (!texto || !texto.trim()) return;

    const comentario = document.createElement("p");
    comentario.textContent = "💬 " + texto.trim();

    post.querySelector(".comentarios").appendChild(comentario);
}
