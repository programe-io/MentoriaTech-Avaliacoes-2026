(() => {
function iniciarProjeto() {
  const raiz = document.getElementById('projeto');
  if (!raiz || raiz.dataset.iniciado) return;
  raiz.dataset.iniciado = 'sim';
// Imagens geradas no navegador: não é preciso enviar arquivos.
function ilustracao(titulo) {
  const texto = String(titulo).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"
    width="900" height="600" viewBox="0 0 900 600">
    <rect width="900" height="600" fill="#176b53"/>
    <circle cx="800" cy="80" r="220" fill="white" opacity=".18"/>
    <circle cx="780" cy="570" r="280" fill="white" opacity=".1"/>
    <text x="55" y="270" fill="white" font-size="32"
      font-family="Arial" textLength="760" lengthAdjust="spacingAndGlyphs">
      ${texto}</text>
    <text x="55" y="520" fill="white" font-size="20"
      font-family="Arial">PROJETO WEB / ILUSTRAÇÃO</text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
// Conteúdos do aluno: edite títulos e textos para personalizar.
const dados = [
  {
    titulo: "Uma receita da minha família",
    texto: "O caderno de receitas guarda memórias de encontros em família. " +
      "Minha proposta é registrar ingredientes e etapas de uma receita " +
      "especial."
  },
  {
    titulo: "Ingredientes regionais",
    texto: "Mandioca, milho e coco aparecem em muitos pratos da região. " +
      "Observar seus usos ajuda a conhecer a cultura local."
  },
  {
    titulo: "Uma sobremesa fácil",
    texto: "Uma sobremesa simples pode começar com frutas da estação. Escolher " +
      "poucos ingredientes facilita o preparo e reduz o desperdício."
  }
];

document.querySelectorAll('[data-ilustracao]').forEach(imagem => {
  const i = (Number(imagem.dataset.ilustracao) - 1) % dados.length;
  imagem.src = ilustracao(dados[i].titulo);
});

const area = document.querySelector('#artigos');
dados.forEach((post, i) => {
  const artigo = document.createElement('article');
  artigo.className = 'card';
  artigo.innerHTML = `
    <img src="${ilustracao(post.titulo)}" alt="${post.titulo}">
    <div class="conteudo">
      <p class="meta">ARTIGO ${i + 1} / 2026</p>
      <h2>${post.titulo}</h2><p>${post.texto}</p>
      <p id="mais-${i}" hidden>
        Meu próximo passo é pesquisar exemplos, registrar minhas
        observações e ampliar este artigo com minhas próprias ideias.
      </p>
      <div class="acoes">
        <button class="ler" aria-expanded="false"
          aria-controls="mais-${i}" type="button">Ler mais</button>
        <button class="curtir" aria-pressed="false" type="button">
          Curtir · 0
        </button>
      </div>
    </div>`;
  area.append(artigo);
});

// Delegação: um ouvinte atende os botões de todos os artigos.
area.addEventListener('click', event => {
  const ler = event.target.closest('.ler');
  const curtir = event.target.closest('.curtir');
  if (ler) {
    const texto = document.getElementById(ler.getAttribute('aria-controls'));
    texto.hidden = !texto.hidden;
    ler.setAttribute('aria-expanded', String(!texto.hidden));
    ler.textContent = texto.hidden ? 'Ler mais' : 'Ler menos';
  }
  if (curtir) {
    const ativo = curtir.getAttribute('aria-pressed') !== 'true';
    curtir.setAttribute('aria-pressed', String(ativo));
    curtir.textContent = ativo ? 'Curtido · 1' : 'Curtir · 0';
  }
});
document.querySelector('#busca').addEventListener('input', event => {
  const termo = event.target.value.toLocaleLowerCase('pt-BR');
  let total = 0;
  area.querySelectorAll('article').forEach(artigo => {
    artigo.hidden = !artigo.textContent.toLocaleLowerCase('pt-BR')
      .includes(termo);
    if (!artigo.hidden) total++;
  });
  document.querySelector('#status').textContent = `${total} artigo(s).`;
});
document.querySelector('#tema').addEventListener('click', event => {
  const ativo = document.body.classList.toggle('escuro');
  event.currentTarget.setAttribute('aria-pressed', String(ativo));
  event.currentTarget.textContent = ativo ? 'Modo claro' : 'Modo escuro';
});

}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciarProjeto, { once: true });
} else {
  iniciarProjeto();
}
})();