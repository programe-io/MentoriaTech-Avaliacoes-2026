
// Selecionar o botão do menu
const botaoMenu = document.querySelector('header button');

// Adicionar evento de clique
botaoMenu.addEventListener('click', function() {
    alert('Menu do Instagram');
    });

    // Mensagem ao clicar no botão de adicionar story
    const adicionarStory = document.querySelector('.story');

    if (adicionarStory) {
        adicionarStory.addEventListener('click', function() {
                alert('Adicionar novo story!');
                    });
                    }
                    