function curtir(botao) {
      let span = botao.querySelector('span');
        let numero = parseInt(span.innerText);
          span.innerText = numero + 1;
            botao.style.color = 'red';
            }
}