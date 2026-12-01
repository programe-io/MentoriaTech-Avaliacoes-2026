// 1. Funcionalidade de Curtir nos Posts
const botoesCurtir = document.querySelectorAll('.btn-curtir');

botoesCurtir.forEach((botao) => {
  let curtidas = 0;

    botao.addEventListener('click', () => {
        curtidas++;
            botao.textContent = `Curtir (${curtidas})`;
              });
              });

              // 2. Funcionalidade de Alternar Tema (Claro/Escuro)
              const btnTema = document.getElementById('btn-tema');

              btnTema.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                });
                ź
        