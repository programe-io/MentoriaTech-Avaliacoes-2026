// Aguarda o carregamento completo da página antes de rodar o código
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Seleciona elementos do seu HTML para manipular
  const tituloPrincipal = document.querySelector('header h1');
  const secao = document.querySelector('main section');

  // 2. Exemplo: altera o texto ou estilo ao clicar no título
  if (tituloPrincipal) {
    tituloPrincipal.style.cursor = 'pointer';
    tituloPrincipal.addEventListener('click', () => {
      alert('Interação funcionando com sucesso!');
    });
  }

  // 3. Exemplo: exibe uma mensagem no console para testes (F12 -> Console)
  console.log('JavaScript conectado corretamente à página!');

});
