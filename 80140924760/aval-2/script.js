function curtir(botao) {
      let span = botao.querySelector('span');
        let numero = parseInt(span.innerText);
          span.innerText = numero + 1;
            botao.style.color = 'red';
            }

            function publicar() {
              let input = document.getElementById('textoPost');
                if (input.value === '') return;
                  let posts = document.getElementById('posts');
                    posts.innerHTML = `
                        <article class="post">
                              <div class="post-topo">
                                      <div class="avatar">D</div>
                                              <b>Dryk</b><span> • agora</span>
                                                    </div>
                                                          <p>${input.value}</p>
                                                                <div class="acoes">
                                                                        <button onclick="curtir(this)">❤️ <span>0</span></button>
                                                                                <button>💬 Comentar</button>
                                                                                        <button>↗ Compartilhar</button>
                                                                                              </div>
                                                                                                  </article>` + posts.innerHTML;
                                                                                                    input.value = '';
                                                                                                    }
}