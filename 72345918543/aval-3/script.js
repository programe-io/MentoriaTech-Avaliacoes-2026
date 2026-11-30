const itens = [
  {
    id: 1,
    personagem: "hello-kitty",
    tag: "🎀 Hello Kitty",
    emoji: "🐱",
    nome: "Pelúcia Hello Kitty Clássica",
    descricao: "Fofinha com laço vermelho e acabamento macio.",
    preco: "R$ 129,90"
  },
  {
    id: 2,
    personagem: "moranguinho",
    tag: "🍓 Moranguinho",
    emoji: "🍓",
    nome: "Caneca Jardim de Morangos",
    descricao: "Estampa frutada e charmosa para café ou chá.",
    preco: "R$ 54,90"
  },
  {
    id: 3,
    personagem: "hello-kitty",
    tag: "🎀 Hello Kitty",
    emoji: "🎀",
    nome: "Caderno Laço Pastel",
    descricao: "Ideal para estudos, anotações e listas diárias.",
    preco: "R$ 34,90"
  },
  {
    id: 4,
    personagem: "moranguinho",
    tag: "🍓 Moranguinho",
    emoji: "🧁",
    nome: "Kit Adesivos Torta de Morango",
    descricao: "Adesivos doces para decorar agendas e estojos.",
    preco: "R$ 24,90"
  }
];

const frases = [
  { autor: "🎀 Hello Kitty diz:", texto: "Você nunca tem amigos demais!" },
  { autor: "🍓 Moranguinho diz:", texto: "Sempre há espaço para mais uma fatia de torta de morango!" },
  { autor: "🎀 Hello Kitty diz:", texto: "Um laço vermelho deixa qualquer dia mais alegre." },
  { autor: "🍓 Moranguinho diz:", texto: "Cultivar boas amizades faz tudo florescer." }
];

const estado = {
  mimos: 0,
  modoMorango: false,
  filtro: "todos",
  indiceFrase: 0
};

const elVitrine = document.getElementById("vitrine");
const elBtnMimo = document.getElementById("btn-mimo");
const elBtnTema = document.getElementById("btn-tema");
const elBtnFrase = document.getElementById("btn-frase");
const elAutor = document.getElementById("personagem-frase");
const elTextoFrase = document.getElementById("texto-frase");

function renderizar() {
  document.body.classList.toggle("modo-morango", estado.modoMorango);
  elBtnMimo.textContent = `Enviar Mimo (${estado.mimos})`;
  elBtnTema.textContent = estado.modoMorango ? "🎀 Modo Hello Kitty" : "🍓 Modo Morango";

  const fraseAtual = frases[estado.indiceFrase];
  elAutor.textContent = fraseAtual.autor;
  elTextoFrase.textContent = `“${fraseAtual.texto}”`;

  document.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.classList.toggle("ativo", btn.dataset.filtro === estado.filtro);
  });

  const filtrados =
    estado.filtro === "todos"
      ? itens
      : itens.filter((item) => item.personagem === estado.filtro);

  elVitrine.innerHTML = filtrados
    .map(
      (item) => `
      <article class="card">
        <div class="topo-card">
          <span class="emoji">${item.emoji}</span>
          <span class="badge">${item.tag}</span>
        </div>
        <h2>${item.nome}</h2>
        <p>${item.descricao}</p>
        <div class="rodape-card">
          <span class="preco">${item.preco}</span>
          <button class="btn btn-secundario btn-reservar" data-nome="${item.nome}">Reservar</button>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".btn-reservar").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(`"${btn.dataset.nome}" adicionado às suas reservas!`);
    });
  });
}

elBtnMimo.addEventListener("click", () => {
  estado.mimos += 1;
  renderizar();
});

elBtnTema.addEventListener("click", () => {
  estado.modoMorango = !estado.modoMorango;
  renderizar();
});

elBtnFrase.addEventListener("click", () => {
  estado.indiceFrase = (estado.indiceFrase + 1) % frases.length;
  renderizar();
});

document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    estado.filtro = btn.dataset.filtro;
    renderizar();
  });
});

renderizar();