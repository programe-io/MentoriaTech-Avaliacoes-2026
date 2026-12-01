// Funcionalidade de curtir publicações

function ativarCurtidas() {
    document.querySelectorAll(".curtir").forEach((botao) => {

        botao.onclick = function() {
            const contador = botao.parentElement.querySelector(".contador");

            let numero = Number(contador.textContent.match(/\d+/)[0]);

            if (botao.classList.contains("ativo")) {
                botao.classList.remove("ativo");
                botao.textContent = "♡ Curtir";
                numero--;
            } else {
                botao.classList.add("ativo");
                botao.textContent = "♥ Curtido";
                numero++;
            }

            contador.textContent = numero + " curtidas";
        };

    });
}

ativarCurtidas();


// Criar novas publicações

const formulario = document.getElementById("form-post");
const feed = document.getElementById("feed");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || mensagem === "") {
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🌵";

    const dados = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const data = document.createElement("span");
    data.textContent = "Agora";

    dados.append(titulo, data);
    usuario.append(avatar, dados);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botao = document.createElement("button");
    botao.className = "curtir";
    botao.textContent = "♡ Curtir";

    const contador = document.createElement("span");
    contador.className = "contador";
    contador.textContent = "0 curtidas";

    acoes.append(botao, contador);

    const descricao = document.createElement("p");
    descricao.className = "descricao";

    const autor = document.createElement("strong");
    autor.textContent = nome + ": ";

    descricao.append(autor, document.createTextNode(mensagem));

    post.append(usuario, acoes, descricao);

    feed.prepend(post);

    ativarCurtidas();

    formulario.reset();

});