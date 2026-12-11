const partidas = [
  {
    id: 101,
    campeonato: "Brasileirão",
    rodada: "11ª Rodada",
    estadio: "Maracanã",
    horario: "16:00",
    status: "ao-vivo",
    minuto: 68,
    casa: "Flamengo",
    fora: "Palmeiras",
    golsCasa: 2,
    golsFora: 1,
    posseCasa: 58,
    chutesCasa: 14,
    chutesFora: 9,
    cartoesCasa: 2,
    cartoesFora: 3,
    formacaoCasa: "4-3-3",
    formacaoFora: "4-2-3-1",
    escalacaoCasa: ["Rossi", "Wesley", "Léo Ortiz", "Léo Pereira", "Ayrton Lucas", "Pulgar", "De la Cruz", "Arrascaeta", "Luiz Araújo", "Bruno Henrique", "Pedro"],
    escalacaoFora: ["Weverton", "Mayke", "Gustavo Gómez", "Murilo", "Piquerez", "Aníbal Moreno", "Zé Rafael", "Estêvão", "Raphael Veiga", "Felipe Anderson", "Flaco López"],
    eventos: [
      { min: "14'", desc: "⚽ Gol de Pedro (Flamengo) após assistência de Arrascaeta" },
      { min: "39'", desc: "🟨 Cartão amarelo para Zé Rafael (Palmeiras)" },
      { min: "52'", desc: "⚽ Gol de Estêvão (Palmeiras) em contra-ataque" },
      { min: "63'", desc: "⚽ Gol de Bruno Henrique (Flamengo)" }
    ]
  },
  {
    id: 102,
    campeonato: "Libertadores",
    rodada: "Quartas - Ida",
    estadio: "Arena do Grêmio",
    horario: "21:30",
    status: "ao-vivo",
    minuto: 34,
    casa: "Grêmio",
    fora: "River Plate",
    golsCasa: 1,
    golsFora: 1,
    posseCasa: 46,
    chutesCasa: 7,
    chutesFora: 8,
    cartoesCasa: 1,
    cartoesFora: 1,
    formacaoCasa: "4-2-3-1",
    formacaoFora: "4-3-3",
    escalacaoCasa: ["Marchesín", "João Pedro", "Kannemann", "Jemerson", "Reinaldo", "Villasanti", "Pepê", "Cristaldo", "Soteldo", "Pavón", "Braithwaite"],
    escalacaoFora: ["Armani", "Bustos", "Paulo Díaz", "González Pírez", "Acuña", "Kranevitter", "Nacho Fernández", "Aliendro", "Echeverri", "Colidio", "Borja"],
    eventos: [
      { min: "11'", desc: "⚽ Gol de Borja (River Plate)" },
      { min: "27'", desc: "⚽ Gol de Cristaldo (Grêmio) de falta" }
    ]
  },
  {
    id: 103,
    campeonato: "Brasileirão",
    rodada: "11ª Rodada",
    estadio: "Neo Química Arena",
    horario: "18:30",
    status: "agendado",
    minuto: 0,
    casa: "Corinthians",
    fora: "São Paulo",
    golsCasa: 0,
    golsFora: 0,
    posseCasa: 50,
    chutesCasa: 0,
    chutesFora: 0,
    cartoesCasa: 0,
    cartoesFora: 0,
    formacaoCasa: "4-4-2",
    formacaoFora: "4-2-3-1",
    escalacaoCasa: ["Hugo Souza", "Matheuzinho", "André Ramalho", "Cacá", "Matheus Bidu", "Raniele", "José Martínez", "Carrillo", "Garro", "Yuri Alberto", "Memphis"],
    escalacaoFora: ["Rafael", "Rafinha", "Arboleda", "Alan Franco", "Welington", "Luiz Gustavo", "Alisson", "Lucas Moura", "Luciano", "Ferreirinha", "Calleri"],
    eventos: ["Partida ainda não iniciada."]
  },
  {
    id: 104,
    campeonato: "Champions League",
    rodada: "Fase de Liga",
    estadio: "Santiago Bernabéu",
    horario: "17:00",
    status: "encerrado",
    minuto: 90,
    casa: "Real Madrid",
    fora: "Manchester City",
    golsCasa: 3,
    golsFora: 2,
    posseCasa: 44,
    chutesCasa: 15,
    chutesFora: 17,
    cartoesCasa: 2,
    cartoesFora: 2,
    formacaoCasa: "4-3-3",
    formacaoFora: "4-2-3-1",
    escalacaoCasa: ["Courtois", "Carvajal", "Militão", "Rüdiger", "Mendy", "Tchouaméni", "Valverde", "Bellingham", "Rodrygo", "Vinícius Jr", "Mbappé"],
    escalacaoFora: ["Ederson", "Walker", "Rúben Dias", "Gvardiol", "Akanji", "Rodri", "Kovacic", "Bernardo Silva", "Foden", "Doku", "Haaland"],
    eventos: [
      { min: "19'", desc: "⚽ Gol de Haaland (Manchester City)" },
      { min: "44'", desc: "⚽ Gol de Vinícius Jr (Real Madrid)" },
      { min: "66'", desc: "⚽ Gol de Bellingham (Real Madrid)" },
      { min: "78'", desc: "⚽ Gol de Foden (Manchester City)" },
      { min: "89'", desc: "⚽ Gol de Rodrygo (Real Madrid)" }
    ]
  }
];

const tabelaTimes = [
  { time: "Flamengo", campeonato: "Brasileirão", j: 10, v: 7, e: 2, d: 1, gp: 21, gc: 9, forma: ["V", "V", "E", "V", "V"] },
  { time: "Palmeiras", campeonato: "Brasileirão", j: 10, v: 6, e: 2, d: 2, gp: 18, gc: 10, forma: ["V", "D", "V", "V", "E"] },
  { time: "São Paulo", campeonato: "Brasileirão", j: 10, v: 5, e: 3, d: 2, gp: 15, gc: 11, forma: ["E", "V", "V", "D", "V"] },
  { time: "Corinthians", campeonato: "Brasileirão", j: 10, v: 5, e: 2, d: 3, gp: 14, gc: 12, forma: ["D", "V", "E", "V", "D"] },
  { time: "Grêmio", campeonato: "Libertadores", j: 6, v: 4, e: 1, d: 1, gp: 11, gc: 6, forma: ["V", "E", "V", "V", "D"] },
  { time: "River Plate", campeonato: "Libertadores", j: 6, v: 4, e: 2, d: 0, gp: 13, gc: 4, forma: ["V", "V", "E", "V", "E"] },
  { time: "Real Madrid", campeonato: "Champions League", j: 6, v: 5, e: 0, d: 1, gp: 16, gc: 7, forma: ["V", "V", "D", "V", "V"] },
  { time: "Manchester City", campeonato: "Champions League", j: 6, v: 4, e: 1, d: 1, gp: 14, gc: 6, forma: ["V", "E", "V", "V", "D"] }
];

const artilharia = [
  { jogador: "Pedro", time: "Flamengo", gols: 9, assistencias: 3 },
  { jogador: "Erling Haaland", time: "Manchester City", gols: 8, assistencias: 1 },
  { jogador: "Miguel Borja", time: "River Plate", gols: 7, assistencias: 2 },
  { jogador: "Estêvão", time: "Palmeiras", gols: 6, assistencias: 4 },
  { jogador: "Vinícius Jr", time: "Real Madrid", gols: 6, assistencias: 5 }
];

let partidaSelecionadaId = partidas[0].id;
let favoritos = JSON.parse(localStorage.getItem("favoritosFutebol") || '["Flamengo"]');

const elGradeJogos = document.getElementById("grade-jogos");
const elPainelDetalhes = document.getElementById("painel-detalhes");
const elResumoContagem = document.getElementById("resumo-contagem");
const elBusca = document.getElementById("campo-busca");
const elFiltroCamp = document.getElementById("filtro-campeonato");
const elFiltroStatus = document.getElementById("filtro-status");
const elApenasFav = document.getElementById("apenas-favoritos");
const elCorpoTabela = document.getElementById("corpo-tabela-completa");
const elFiltroTabelaCamp = document.getElementById("filtro-tabela-camp");
const elListaArtilheiros = document.getElementById("lista-artilheiros");

function salvarFavoritos() {
  localStorage.setItem("favoritosFutebol", JSON.stringify(favoritos));
}

function toggleFavorito(time) {
  if (favoritos.includes(time)) {
    favoritos = favoritos.filter((t) => t !== time);
  } else {
    favoritos.push(time);
  }
  salvarFavoritos();
  renderizarTudo();
}

function badgeStatusHTML(p) {
  if (p.status === "ao-vivo") {
    return `<span class="badge-status st-ao-vivo">● AO VIVO ${p.minuto}'</span>`;
  }
  if (p.status === "encerrado") {
    return `<span class="badge-status st-encerrado">ENCERRADO</span>`;
  }
  return `<span class="badge-status st-agendado">HOJE ${p.horario}</span>`;
}

function filtrarPartidas() {
  const busca = elBusca.value.trim().toLowerCase();
  const camp = elFiltroCamp.value;
  const st = elFiltroStatus.value;
  const soFav = elApenasFav.checked;

  return partidas.filter((p) => {
    const matchCamp = camp === "todos" || p.campeonato === camp;
    const matchStatus = st === "todos" || p.status === st;
    const matchFav = !soFav || favoritos.includes(p.casa) || favoritos.includes(p.fora);
    const noElenco =
      p.escalacaoCasa.some((j) => j.toLowerCase().includes(busca)) ||
      p.escalacaoFora.some((j) => j.toLowerCase().includes(busca));
    const matchBusca =
      !busca ||
      p.casa.toLowerCase().includes(busca) ||
      p.fora.toLowerCase().includes(busca) ||
      p.estadio.toLowerCase().includes(busca) ||
      noElenco;

    return matchCamp && matchStatus && matchFav && matchBusca;
  });
}

function renderizarJogos() {
  const lista = filtrarPartidas();
  elResumoContagem.textContent = `${lista.length} ${lista.length === 1 ? "partida" : "partidas"}`;

  if (lista.length === 0) {
    elGradeJogos.innerHTML = `<div class="cartao vazio">Nenhuma partida encontrada para os filtros atuais.</div>`;
    return;
  }

  elGradeJogos.innerHTML = lista
    .map((p) => {
      const favCasa = favoritos.includes(p.casa);
      const favFora = favoritos.includes(p.fora);
      const ativa = p.id === partidaSelecionadaId ? "selecionado" : "";

      return `
        <article class="cartao card-jogo ${ativa}" data-id="${p.id}">
          <div class="topo-jogo">
            <span>${p.campeonato} • ${p.rodada}</span>
            ${badgeStatusHTML(p)}
          </div>

          <div class="linha-placar">
            <div class="equipe-box casa">
              <span>${p.casa}</span>
              <button class="btn-fav ${favCasa ? "ativo" : ""}" type="button" data-fav="${p.casa}" title="Favoritar ${p.casa}">★</button>
            </div>

            <div class="placar-box">${p.golsCasa} - ${p.golsFora}</div>

            <div class="equipe-box fora">
              <button class="btn-fav ${favFora ? "ativo" : ""}" type="button" data-fav="${p.fora}" title="Favoritar ${p.fora}">★</button>
              <span>${p.fora}</span>
            </div>
          </div>

          <div class="rodape-jogo">
            <span>🏟 ${p.estadio}</span>
            <button class="btn-mini" type="button" data-gol="${p.id}">+ Gol</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function barraEstatisticaHTML(label, valCasa, valFora, sufixo = "") {
  const total = valCasa + valFora || 1;
  const pctCasa = Math.round((valCasa / total) * 100);
  const pctFora = 100 - pctCasa;

  return `
    <div class="estatistica-linha">
      <div class="estatistica-labels">
        <strong>${valCasa}${sufixo}</strong>
        <span>${label}</span>
        <strong>${valFora}${sufixo}</strong>
      </div>
      <div class="barra-est">
        <div class="barra-casa" style="width: ${pctCasa}%"></div>
        <div class="barra-fora" style="width: ${pctFora}%"></div>
      </div>
    </div>
  `;
}

function renderizarDetalhes() {
  const p = partidas.find((item) => item.id === partidaSelecionadaId);
  if (!p) {
    elPainelDetalhes.innerHTML = `<p class="vazio">Selecione uma partida para ver os detalhes.</p>`;
    return;
  }

  elPainelDetalhes.innerHTML = `
    <div class="detalhe-cabecalho">
      <div class="topo-jogo" style="justify-content:center; gap:10px;">
        <span>${p.campeonato}</span>
        ${badgeStatusHTML(p)}
      </div>
      <div class="detalhe-placar">${p.casa} ${p.golsCasa} x ${p.golsFora} ${p.fora}</div>
      <small style="color:var(--texto-muted)">🏟 ${p.estadio} • ${p.rodada}</small>
    </div>

    <h3 class="sub-titulo-bloco">Estatísticas</h3>
    ${barraEstatisticaHTML("Posse de bola", p.posseCasa, 100 - p.posseCasa, "%")}
    ${barraEstatisticaHTML("Finalizações", p.chutesCasa, p.chutesFora)}
    ${barraEstatisticaHTML("Cartões", p.cartoesCasa, p.cartoesFora)}

    <h3 class="sub-titulo-bloco">Linha do tempo</h3>
    <div class="timeline">
      ${p.eventos.map((ev) => `<div class="evento-item"><strong>${ev.min}</strong> ${ev.desc}</div>`).join("")}
    </div>

    <h3 class="sub-titulo-bloco">Escalações (${p.formacaoCasa} vs ${p.formacaoFora})</h3>
    <div class="escalacoes-grid">
      <div>
        <strong>${p.casa}</strong>
        <ul class="lista-jogadores">
          ${p.escalacaoCasa.map((j, i) => `<li>${i + 1}. ${j}</li>`).join("")}
        </ul>
      </div>
      <div>
        <strong>${p.fora}</strong>
        <ul class="lista-jogadores">
          ${p.escalacaoFora.map((j, i) => `<li>${i + 1}. ${j}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderizarTabela() {
  const camp = elFiltroTabelaCamp.value;
  const dados = tabelaTimes
    .filter((t) => camp === "todos" || t.campeonato === camp)
    .map((t) => ({
      ...t,
      sg: t.gp - t.gc,
      pts: t.v * 3 + t.e
    }))
    .sort((a, b) => b.pts - a.pts || b.sg - a.sg || b.gp - a.gp);

  elCorpoTabela.innerHTML = dados
    .map(
      (t, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><strong>${t.time}</strong></td>
        <td>${t.campeonato}</td>
        <td>${t.j}</td>
        <td>${t.v}</td>
        <td>${t.e}</td>
        <td>${t.d}</td>
        <td>${t.gp}</td>
        <td>${t.gc}</td>
        <td>${t.sg > 0 ? `+${t.sg}` : t.sg}</td>
        <td class="pts-col">${t.pts}</td>
        <td>
          <div class="forma-badges">
            ${t.forma.map((f) => `<span class="forma forma-${f}">${f}</span>`).join("")}
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderizarArtilharia() {
  const ordenados = [...artilharia].sort((a, b) => b.gols - a.gols || b.assistencias - a.assistencias);

  elListaArtilheiros.innerHTML = ordenados
    .map(
      (a, idx) => `
      <article class="cartao card-artilheiro">
        <div>
          <span class="pill">#${idx + 1} • ${a.time}</span>
          <h3 style="margin-top:6px; font-size:1.05rem;">${a.jogador}</h3>
          <small style="color:var(--texto-muted)">${a.assistencias} assistências</small>
        </div>
        <div class="gols-numero">
          ${a.gols}
          <div style="font-size:0.72rem; font-weight:600; color:var(--texto-muted);">GOLS</div>
        </div>
      </article>
    `
    )
    .join("");
}

function registrarGol(idPartida) {
  const p = partidas.find((item) => item.id === idPartida);
  if (!p) return;

  if (p.status === "agendado") {
    p.status = "ao-vivo";
    p.minuto = 15;
    if (p.eventos[0] === "Partida ainda não iniciada.") p.eventos = [];
  }

  const fazCasa = Math.random() < 0.5;
  const timeGol = fazCasa ? p.casa : p.fora;
  const elenco = fazCasa ? p.escalacaoCasa : p.escalacaoFora;
  const autor = elenco[Math.floor(Math.random() * (elenco.length - 1)) + 1] || elenco[0];

  if (fazCasa) {
    p.golsCasa += 1;
    p.chutesCasa += 1;
  } else {
    p.golsFora += 1;
    p.chutesFora += 1;
  }

  const minLabel = p.status === "encerrado" ? "90'" : `${p.minuto}'`;
  p.eventos.unshift({ min: minLabel, desc: `⚽ Gol de ${autor} (${timeGol})` });

  const art = artilharia.find((a) => a.jogador === autor);
  if (art) art.gols += 1;

  partidaSelecionadaId = p.id;
  renderizarTudo();
}

function avancarTempoAoVivo() {
  partidas.forEach((p) => {
    if (p.status === "ao-vivo") {
      p.minuto += 10;
      p.chutesCasa += Math.floor(Math.random() * 2);
      p.chutesFora += Math.floor(Math.random() * 2);
      if (p.minuto >= 90) {
        p.minuto = 90;
        p.status = "encerrado";
      }
    }
  });
  renderizarTudo();
}

function simularRodadaCompleta() {
  partidas.forEach((p) => {
    const gC = Math.floor(Math.random() * 4);
    const gF = Math.floor(Math.random() * 4);
    p.golsCasa = gC;
    p.golsFora = gF;
    p.status = "encerrado";
    p.minuto = 90;
    p.chutesCasa = 8 + Math.floor(Math.random() * 9);
    p.chutesFora = 7 + Math.floor(Math.random() * 9);

    const tCasa = tabelaTimes.find((t) => t.time === p.casa);
    const tFora = tabelaTimes.find((t) => t.time === p.fora);

    if (tCasa && tFora) {
      tCasa.j += 1;
      tFora.j += 1;
      tCasa.gp += gC;
      tCasa.gc += gF;
      tFora.gp += gF;
      tFora.gc += gC;

      if (gC > gF) {
        tCasa.v += 1;
        tFora.d += 1;
        tCasa.forma = [...tCasa.forma.slice(1), "V"];
        tFora.forma = [...tFora.forma.slice(1), "D"];
      } else if (gF > gC) {
        tFora.v += 1;
        tCasa.d += 1;
        tFora.forma = [...tFora.forma.slice(1), "V"];
        tCasa.forma = [...tCasa.forma.slice(1), "D"];
      } else {
        tCasa.e += 1;
        tFora.e += 1;
        tCasa.forma = [...tCasa.forma.slice(1), "E"];
        tFora.forma = [...tFora.forma.slice(1), "E"];
      }
    }
  });

  renderizarTudo();
}

// Navegação entre abas
document.querySelectorAll(".aba").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".aba").forEach((b) => b.classList.remove("ativa"));
    document.querySelectorAll(".secao").forEach((s) => s.classList.remove("ativa"));
    btn.classList.add("ativa");
    document.getElementById(`secao-${btn.dataset.aba}`).classList.add("ativa");
  });
});

// Eventos delegados na lista de jogos
elGradeJogos.addEventListener("click", (e) => {
  const btnFav = e.target.closest("[data-fav]");
  if (btnFav) {
    e.stopPropagation();
    toggleFavorito(btnFav.dataset.fav);
    return;
  }

  const btnGol = e.target.closest("[data-gol]");
  if (btnGol) {
    e.stopPropagation();
    registrarGol(Number(btnGol.dataset.gol));
    return;
  }

  const card = e.target.closest(".card-jogo");
  if (card) {
    partidaSelecionadaId = Number(card.dataset.id);
    renderizarJogos();
    renderizarDetalhes();
  }
});

[elBusca, elFiltroCamp, elFiltroStatus, elApenasFav].forEach((el) => {
  el.addEventListener("input", renderizarJogos);
  el.addEventListener("change", renderizarJogos);
});

elFiltroTabelaCamp.addEventListener("change", renderizarTabela);
document.getElementById("btn-avancar-tempo").addEventListener("click", avancarTempoAoVivo);
document.getElementById("btn-simular-rodada").addEventListener("click", simularRodadaCompleta);

function renderizarTudo() {
  renderizarJogos();
  renderizarDetalhes();
  renderizarTabela();
  renderizarArtilharia();
}

renderizarTudo();