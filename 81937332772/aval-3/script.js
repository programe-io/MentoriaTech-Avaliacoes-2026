```
// Capturando os elementos
const formulario = document.querySelector('form');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

// Evento de envio do formulário
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    if (nome.value === '' || email.value === '' || senha.value === '') {
        alert('Por favor, preencha todos os campos!');
    } else {
        alert(`Cadastro realizado com sucesso!\nNome: ${nome.value}\nE-mail: ${email.value}`);
        formulario.reset();
    }
});
```

Conversa

Criar vídeos

Criar imagens

Criar documentos

Criar Slides

Criar Sheets

Dever de casa

Traduzir

Mais habilidades

Mais habilidades

Habilidades