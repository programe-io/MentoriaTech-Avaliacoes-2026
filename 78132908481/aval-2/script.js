
// Função para curtir publicação
function curtir(botao) {

    let contador = botao.querySelector("span");

    let quantidade = Number(contador.innerText);

    quantidade++;

    contador.innerText = quantidade;
}


// Função para comentar
function comentar(botao) {

    let area = botao.parentElement;

    let campo = area.querySelector("input");

    let lista = area.querySelector(".lista-comentarios");

    let mensagem = campo.value.trim();

    if (mensagem === "") {
        alert("Digite um comentário!");
        return;
    }

    let novoComentario = document.createElement("p");

    novoComentario.innerText = mensagem;

    lista.appendChild(novoComentario);

    campo.value = "";
}


// Função para criar publicação
function criarPost() {

    let nome = document.getElementById("nome").value.trim();

    let texto = document.getElementById("texto").value.trim();

    let imagem = document.getElementById("imagem").value.trim();

    if (nome === "" || texto === "") {

        alert("Preencha seu nome e sua publicação!");

        return;
    }

    let lista = document.getElementById("lista-posts");

    let post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="usuario">
            <img src="https://i.pravatar.cc/100?img=5">
            <div>
                <h3></h3>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p></p>

        ${imagem ? '<img class="foto-post">' : ''}

        <div class="acoes">
            <button class="curtir">
                ❤️ Curtir <span>0</span>
            </button>
        </div>

        <div class="comentarios">
            <input type="text"
            placeholder="Escreva um comentário...">

            <button>Comentar</button>

            <div class="lista-comentarios"></div>
        </div>
    `;

    post.querySelector(".usuario h3").textContent = nome;

    post.querySelector(".post p, p").textContent = texto;

    if (imagem) {
        post.querySelector(".foto-post").src = imagem;
    }

    post.querySelector(".curtir").onclick = function() {
        curtir(this);
    };

    post.querySelector(".comentarios button").onclick = function() {
        comentar(this);
    };

    lista.prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("texto").value = "";
    document.getElementById("imagem").value = "";
}
