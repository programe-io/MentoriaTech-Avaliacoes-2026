// Pega todos os links das bonecas
let links = document.querySelectorAll('.card a');
let mensagem = document.getElementById('mensagem');

// Para cada link, quando clicar mostra uma mensagem
links.forEach(function(link) {
  link.addEventListener('click', function() {
      mensagem.innerText = "Você clicou para ver: " + link.innerText + " 💖";
        });
        });

        // Mensagem quando passar o mouse na boneca
        let cards = document.querySelectorAll('.card');

        cards.forEach(function(card) {
          card.addEventListener('mouseover', function() {
              let nome = card.querySelector('h2').innerText;
                  mensagem.innerText = "Essa é a " + nome + "! Clica no botão para ver ela!";
                    });
                    });