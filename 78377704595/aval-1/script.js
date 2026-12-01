
// Função para curtir uma postagem
function curtir(botao) {
    let contador = botao.nextElementSibling;

    let numero = parseInt(contador.innerText);

    numero++;

    contador.innerText = numero + " curtidas";
}

// Função para adicionar uma postagem
function adicionarPost() {

    let titulo = document.getElementById("titulo").value;

    let conteudo = document.getElementById("conteudo").value;

    // Verificar se os campos estão preenchidos
    if (titulo === "" || conteudo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Criar uma nova postagem
    let post = document.createElement("div");

    post.className = "post";

    // Criar título
    let novoTitulo = document.createElement("h2");
    novoTitulo.textContent = titulo;

    // Criar conteúdo
    let novoConteudo = document.createElement("p");
    novoConteudo.textContent = conteudo;

    // Criar botão de curtir
    let botao = document.createElement("button");
    botao.textContent = "Curtir ❤️";

    botao.onclick = function() {
        curtir(botao);
    };

    // Criar contador de curtidas
    let curtidas = document.createElement("span");
    curtidas.textContent = "0 curtidas";

    // Adicionar elementos à postagem
    post.appendChild(novoTitulo);
    post.appendChild(novoConteudo);
    post.appendChild(botao);
    post.appendChild(curtidas);

    // Mostrar postagem na página
    document.getElementById("postagens").appendChild(post);

    // Limpar os campos
    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    alert("Postagem publicada com sucesso!");
}
