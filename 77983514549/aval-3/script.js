// CARREGAR PUBLICAÇÕES SALVAS
let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || [];

function salvarPublicacoes() {
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
}

// CURTIR PUBLICAÇÕES
function curtir(botao) {
    const contador = botao.querySelector("span");

    let curtidas = Number(contador.textContent);

    if (botao.classList.contains("curtido")) {
        curtidas--;
        botao.classList.remove("curtido");
        botao.firstChild.textContent = "♡ Curtir ";
    } else {
        curtidas++;
        botao.classList.add("curtido");
        botao.firstChild.textContent = "♥ Curtido ";
    }

    contador.textContent = curtidas;
}

// CRIAR PUBLICAÇÃO
function publicar() {
    const foto = document.getElementById("foto");
    const legenda = document.getElementById("legenda");

    if (foto.files.length === 0) {
        alert("Escolha uma foto primeiro!");
        return;
    }

    const arquivo = foto.files[0];

    if (!arquivo.type.startsWith("image/")) {
        alert("Escolha uma imagem válida!");
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function() {
        const novaPublicacao = {
            id: Date.now(),
            legenda: legenda.value,
            imagem: leitor.result,
            curtidas: 0
        };

        publicacoes.unshift(novaPublicacao);

        salvarPublicacoes();
        mostrarPublicacoes();

        legenda.value = "";
        foto.value = "";
    };

    leitor.readAsDataURL(arquivo);
}

// MOSTRAR PUBLICAÇÕES
function mostrarPublicacoes() {
    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    publicacoes.forEach(function(post) {
        const postagem = document.createElement("div");
        postagem.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "@usuario";

        const imagem = document.createElement("img");
        imagem.src = post.imagem;
        imagem.style.width = "100%";
        imagem.style.borderRadius = "8px";

        const texto = document.createElement("p");
        texto.textContent = post.legenda;

        const botao = document.createElement("button");
        botao.textContent = "♡ Curtir " + post.curtidas;

        botao.onclick = function() {
            post.curtidas++;
            salvarPublicacoes();
            mostrarPublicacoes();
        };

        // BOTÃO DE EXCLUIR
        const excluir = document.createElement("button");

        excluir.textContent = "🗑️ Excluir";

        excluir.style.backgroundColor = "#e53935";

        excluir.onclick = function() {

        const confirmar = confirm("Deseja excluir esta publicação?");

        if (confirmar) {

        publicacoes = publicacoes.filter(function(item) {
            return item.id !== post.id;
        });

        salvarPublicacoes();
        mostrarPublicacoes();
    }
    };

        postagem.append(titulo, imagem, texto, botao, excluir);
        feed.appendChild(postagem);
    });
}

// INICIAR O FEED
mostrarPublicacoes();