function curtir(botao) {
      let numero = botao.querySelector("span");
        numero.textContent = parseInt(numero.textContent) + 1;
        }

        function postar() {
          let texto = document.getElementById("textoPost").value;
            if (texto === "") {
                alert("Escreva alguma coisa para postar!");
                    return;
                      }

                        let feed = document.getElementById("feed");
                          let novoPost = document.createElement("div");
                            novoPost.className = "post";
                              novoPost.innerHTML = "<h3>Você</h3><p>" + texto + "</p><button onclick='curtir(this)'>Curtir ❤️ <span>0</span></button>";
                                feed.prepend(novoPost);
                                  document.getElementById("textoPost").value = "";
                                  }
}