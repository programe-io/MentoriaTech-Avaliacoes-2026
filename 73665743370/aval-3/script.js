let curtido = false;
let likes = 0;

function toggleCurtir() {
  curtido = !curtido;
    likes = curtido ? likes + 1 : likes - 1;

      const btn = document.getElementById('btn-coracao');
        btn.innerText = curtido ? 'Descurtir' : 'Curtir';
          btn.style.color = curtido ? '#ed4956' : '#0095f6';

            document.getElementById('contador-likes').innerText =
                `${likes} ${likes === 1 ? 'curtida' : 'curtidas'}`;
                }

                function comentar() {
                  const input = document.getElementById('input-comentario');
                    const texto = input.value.trim();

                      if (!texto) return;

                        const li = document.createElement('li');
                          li.innerHTML = `<strong>você</strong> ${texto}`;
                            document.getElementById('comentarios').appendChild(li);

                              input.value = '';
                              }