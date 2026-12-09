const curtidas = document.querySelectorAll(".curtir");

curtidas.forEach(function(botao) {
  botao.addEventListener("click", function() {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    if (botao.classList.contains("ativo")) {
      botao.classList.remove("ativo");
      botao.innerHTML = "♡";

      let numero = parseInt(likes.textContent);
      likes.textContent = (numero - 1) + " curtidas";
    } else {
      botao.classList.add("ativo");
      botao.innerHTML = "♥";

      let numero = parseInt(likes.textContent);
      likes.textContent = (numero + 1) + " curtidas";
    }
  });
});

document.querySelectorAll(".publicar").forEach(function(botao) {
  botao.addEventListener("click", function() {
    const post = botao.closest(".post");
    const entrada = post.querySelector(".entrada");
    const comentarios = post.querySelector(".comentarios");

    if (entrada.value.trim() !== "") {
      const novoComentario = document.createElement("p");

      const nome = document.createElement("strong");
      nome.textContent = "meu_perfil: ";

      novoComentario.appendChild(nome);
      novoComentario.appendChild(
        document.createTextNode(entrada.value)
      );

      comentarios.appendChild(novoComentario);
      entrada.value = "";
    }
  });
});

document.querySelectorAll(".salvar").forEach(function(botao) {
  botao.addEventListener("click", function() {
    botao.classList.toggle("ativo");

    if (botao.classList.contains("ativo")) {
      botao.innerHTML = "▣";
    } else {
      botao.innerHTML = "♧";
    }
  });
});

document.querySelectorAll(".comentar").forEach(function(botao) {
  botao.addEventListener("click", function() {
    const post = botao.closest(".post");
    post.querySelector(".entrada").focus();
  });
});