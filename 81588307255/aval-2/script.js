hlet jogos = [
  { nome: "GTA VI", categoria: "ação", nota: "10/10", desc: "Mundo aberto gigante em Vice City.", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400" },
  { nome: "【entity-Free Fire¦canonical_name=Free Fire】", categoria: "ação", nota: "9/10", desc: "Battle royale rápido pra jogar com amigos.", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400" },
  { nome: "【entity-Minecraft¦canonical_name=Minecraft】", categoria: "aventura", nota: "10/10", desc: "Construa e explore seu mundo do zero.", img: "https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?w=400" },
  { nome: "EA FC 26", categoria: "esporte", nota: "8.5/10", desc: "O melhor jogo de futebol da atualidade.", img: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400" },
  { nome: "Zelda", categoria: "aventura", nota: "10/10", desc: "Aventura épica cheia de mistérios.", img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400" }
];

let categoriaAtual = "todos";

function mostrarJogos(lista) {
  let area = document.getElementById("lista-jogos");
  area.innerHTML = "";
  lista.forEach(jogo => {
    area.innerHTML += `
      <div class="card">
        <img src="${jogo.img}">
        <h3>${jogo.nome}</h3>
        <span>${jogo.categoria} | Nota ${jogo.nota}</span>
        <p style="margin:10px 0">${jogo.desc}</p>
        <button onclick="curtir(this)">❤️ Curtir</button>
      </div>
    `;
  });
}

function filtrarCategoria(cat) {
  categoriaAtual = cat;
  filtrarJogos();
}

function filtrarJogos() {
  let texto = document.getElementById("busca").value.toLowerCase();
  let filtrados = jogos.filter(j => {
    let okCat = categoriaAtual === "todos" || j.categoria === categoriaAtual;
    let okBusca = j.nome.toLowerCase().includes(texto);
    return okCat && okBusca;
  });
  mostrarJogos(filtrados);
}

function curtir(botao) {
  botao.innerHTML = "❤️ Curtiu!";
  botao.style.background = "#ff0055";
}

mostrarJogos(jogos);