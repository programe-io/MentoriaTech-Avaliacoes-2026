// Cria o título
const titulo = document.createElement('h2');
titulo.textContent = 'Cliques: 0';
titulo.style.fontFamily = 'sans-serif';
titulo.style.textAlign = 'center';
titulo.style.marginTop = '40px';

// Cria o botão
const botao = document.createElement('button');
botao.textContent = 'Clique para mudar a cor!';
botao.style.display = 'block';
botao.style.margin = '20px auto';
botao.style.padding = '12px 24px';
botao.style.fontSize = '16px';
botao.style.cursor = 'pointer';
botao.style.borderRadius = '8px';
botao.style.border = 'none';
botao.style.backgroundColor = '#2563eb';
botao.style.color = '#ffffff';

// Adiciona os elementos à página
document.body.appendChild(titulo);
document.body.appendChild(botao);

// Lógica de interação
let cliques = 0;
const cores = ['#f8fafc', '#fef08a', '#bbf7d0', '#bfdbfe', '#fbcfe8', '#e9d5ff'];

botao.addEventListener('click', () => {
  cliques++;
    titulo.textContent = `Cliques: ${cliques}`;
      const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
        document.body.style.backgroundColor = corAleatoria;
        });
        