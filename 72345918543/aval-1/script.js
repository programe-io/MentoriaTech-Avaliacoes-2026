// Dados de exemplo do catálogo temático
const itensFofos = [
  {
    id: 1,
    nome: "Caneca Laço Clássico",
    categoria: "casa",
    preco: "R$ 59,90",
    emoji: "🎀",
    descricao: "Cerâmica branca com laço vermelho brilhante."
  },
  {
    id: 2,
    nome: "Caderno Pastel",
    categoria: "papelaria",
    preco: "R$ 34,90",
    emoji: "📓",
    descricao: "Capa rosa suave com folhas pautadas."
  },
  {
    id: 3,
    nome: "Pelúcia Hello Kitty",
    categoria: "pelucias",
    preco: "R$ 129,90",
    emoji: "🐱",
    descricao: "Macia e fofinha para decorar o quarto."
  },
  {
    id: 4,
    nome: "Kit Adesivos & Washi Tape",
    categoria: "papelaria",
    preco: "R$ 24,90",
    emoji: "✨",
    descricao: "Ideal para planners, agendas e diários."
  }
];

const frasesHelloKitty = [
  "Você nunca tem amigos demais!",
  "Um laço vermelho deixa qualquer dia mais alegre.",
  "Feito com carinho, açúcar e boas risadas.",
  "Hora de fazer uma torta de maçã com a mamãe!"
];

// Estado da aplicação
const estado = {
  categoriaAtiva: "todos",
  lacos: 0,
  indiceFrase: 0,
  modoEscuroSuave: false
};

// Injeta CSS diretamente via JavaScript
function aplicarEstilos() {
  const estilo = document.createElement("style");
  estilo.textContent = `
    :root {
      --bg: #fff5f8;
      --card: #ffffff;
      --texto: #3b232d;
      --rosa: #ff5c8d;
      --rosa-claro: #ffd6e3;
      --borda: #ffc2d4;
    }

    body.tema-uva {
      --bg: #241623;
      --card: #342033;
      --texto: #ffeef5;
      --rosa: #ff7aa2;
      --rosa-claro: #543252;
      --borda: #6e426b;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }

    body {
      background: var(--bg);
      color: var(--texto);
      transition: background 0.25s ease, color 0.25s ease;
      padding: 24px 16px 60px;
    }

    .container { max-width: 880px; margin: 0 auto; }

    header {
      background: var(--card);
      border: 2px solid var(--borda);
      border-radius: 24px;
      padding: 24px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      box-shadow: 0 8px 24px rgba(255, 92, 141, 0.08);
    }

    .marca h1 { font-size: 1.75rem; color: var(--rosa); }
    .marca p { opacity: 0.85; margin-top: 4px; }

    .acoes-topo { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }

    button {
      cursor: pointer;
      border: 1.5px solid var(--borda);
      background: var(--rosa-claro);
      color: var(--texto);
      padding: 10px 16px;
      border-radius: 999px;
      font-weight: 600;
      transition: transform 0.12s ease, background 0.2s ease;
    }

    button:hover { transform: translateY(-1px); }
    button.ativo { background: var(--rosa); color: #fff; border-color: var(--rosa); }

    .banner-frase {
      margin-top: 20px;
      background: var(--card);
      border: 2px dashed var(--borda);
      border-radius: 20px;
      padding: 18px 22px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .filtros {
      margin: 24px 0 16px;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
    }

    .card {
      background: var(--card);
      border: 2px solid var(--borda);
      border-radius: 20px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }

    .emoji { font-size: 2.2rem; }
    .preco { font-weight: 700; color: var(--rosa); font-size: 1.1rem; }
  `;
  document.head.appendChild(estilo);
}

// Renderiza a interface completa
function renderizar() {
  const app = document.getElementById("app");
  document.body.classList.toggle("tema-uva", estado.modoEscuroSuave);

  const itensFiltrados =
    estado.categoriaAtiva === "todos"
      ? itensFofos
      : itensFofos.filter((item) => item.categoria === estado.categoriaAtiva);

  const categorias = ["todos", "casa", "papelaria", "pelucias"];

  app.innerHTML = `
    <div class="container">
      <header>
        <div class="marca">
          <h1>🎀 Hello Kitty Corner</h1>
          <p>Cantinho temático feito 100% com JavaScript</p>
        </div>
        <div class="acoes-topo">
          <button id="btn-laco">Dar um Laço (${estado.lacos})</button>
          <button id="btn-tema">${estado.modoEscuroSuave ? "☀️ Modo Rosa" : "🌙 Modo Uva"}</button>
        </div>
      </header>

      <section class="banner-frase">
        <div>
          <strong>Mensagem do dia:</strong>
          <p id="texto-frase">${frasesHelloKitty[estado.indiceFrase]}</p>
        </div>
        <button id="btn-frase">Nova frase</button>
      </section>

      <nav class="filtros" aria-label="Categorias">
        ${categorias
          .map(
            (cat) => `
          <button class="btn-filtro ${estado.categoriaAtiva === cat ? "ativo" : ""}" data-cat="${cat}">
            ${cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        `
          )
          .join("")}
      </nav>

      <main class="grid">
        ${itensFiltrados
          .map(
            (item) => `
          <article class="card">
            <div>
              <div class="emoji">${item.emoji}</div>
              <h3>${item.nome}</h3>
              <p style="opacity:0.85; margin-top:6px; font-size:0.95rem;">${item.descricao}</p>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
              <span class="preco">${item.preco}</span>
              <button class="btn-comprar" data-nome="${item.nome}">Reservar</button>
            </div>
          </article>
        `
          )
          .join("")}
      </main>
    </div>
  `;

  configurarEventos();
}

function configurarEventos() {
  document.getElementById("btn-laco").addEventListener("click", () => {
    estado.lacos += 1;
    renderizar();
  });

  document.getElementById("btn-tema").addEventListener("click", () => {
    estado.modoEscuroSuave = !estado.modoEscuroSuave;
    renderizar();
  });

  document.getElementById("btn-frase").addEventListener("click", () => {
    estado.indiceFrase = (estado.indiceFrase + 1) % frasesHelloKitty.length;
    renderizar();
  });

  document.querySelectorAll(".btn-filtro").forEach((btn) => {
    btn.addEventListener("click", () => {
      estado.categoriaAtiva = btn.dataset.cat;
      renderizar();
    });
  });

  document.querySelectorAll(".btn-comprar").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(`"${btn.dataset.nome}" adicionado à sua lista de desejos! 🎀`);
    });
  });
}

// Inicialização
aplicarEstilos();
renderizar();