:root {
  --fundo: #0b1310;
  --superficie: #13221c;
  --superficie-2: #1a2e25;
  --borda: #284639;
  --texto: #f1f7f4;
  --texto-suave: #9fb8ad;
  --verde: #16a34a;
  --verde-claro: #22c55e;
  --ao-vivo: #ef4444;
  --raio: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--fundo);
  color: var(--texto);
  line-height: 1.5;
  min-height: 100vh;
}

.container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 20px;
}

.topo {
  background: linear-gradient(180deg, rgba(22, 163, 74, 0.18), rgba(19, 34, 28, 0.96));
  border-bottom: 1px solid var(--borda);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(8px);
}

.topo-conteudo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.marca {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bola {
  font-size: 2rem;
}

.marca h1 {
  font-size: 1.4rem;
  letter-spacing: -0.02em;
}

.subtitulo {
  font-size: 0.85rem;
  color: var(--texto-suave);
}

.controles {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.campo-busca,
.seletor {
  background-color: var(--superficie);
  color: var(--texto);
  border: 1px solid var(--borda);
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 0.9rem;
  outline: none;
}

.campo-busca:focus,
.seletor:focus {
  border-color: var(--verde-claro);
}

.botao {
  border: none;
  border-radius: 8px;
  padding: 9px 16px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background-color 0.15s ease;
}

.botao:active {
  transform: scale(0.98);
}

.botao-primario {
  background-color: var(--verde);
  color: #ffffff;
}

.botao-primario:hover {
  background-color: var(--verde-claro);
}

.grade-principal {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 24px;
  padding-top: 28px;
  padding-bottom: 48px;
  align-items: start;
}

@media (max-width: 860px) {
  .grade-principal {
    grid-template-columns: 1fr;
  }
}

.cabecalho-secao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.cabecalho-secao h2 {
  font-size: 1.15rem;
}

.badge {
  background-color: var(--superficie-2);
  border: 1px solid var(--borda);
  color: var(--texto-suave);
  font-size: 0.78rem;
  padding: 3px 10px;
  border-radius: 999px;
}

.lista-jogos {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cartao {
  background-color: var(--superficie);
  border: 1px solid var(--borda);
  border-radius: var(--raio);
}

.jogo-card {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.15s ease;
}

.jogo-card:hover {
  border-color: var(--verde-claro);
}

.jogo-topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--texto-suave);
}

.status {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.72rem;
  padding: 2px 8px;
  border-radius: 6px;
}

.status-ao-vivo {
  background-color: rgba(239, 68, 68, 0.18);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.45);
}

.status-encerrado {
  background-color: rgba(159, 184, 173, 0.14);
  color: var(--texto-suave);
}

.status-agendado {
  background-color: rgba(34, 197, 94, 0.15);
  color: #86efac;
}

.confronto {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
}

.time {
  font-weight: 600;
  font-size: 1rem;
}

.time-casa {
  text-align: right;
}

.time-fora {
  text-align: left;
}

.placar {
  background-color: var(--superficie-2);
  border: 1px solid var(--borda);
  border-radius: 8px;
  padding: 6px 14px;
  font-weight: 800;
  font-size: 1.15rem;
  min-width: 78px;
  text-align: center;
  letter-spacing: 0.05em;
}

.jogo-rodape {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--texto-suave);
  border-top: 1px solid rgba(40, 70, 57, 0.5);
  padding-top: 10px;
}

.btn-gol {
  background-color: transparent;
  color: var(--verde-claro);
  border: 1px solid var(--borda);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-gol:hover {
  background-color: var(--superficie-2);
}

.tabela-wrap {
  overflow-x: auto;
}

.tabela {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.tabela th,
.tabela td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid rgba(40, 70, 57, 0.55);
}

.tabela th {
  color: var(--texto-suave);
  font-size: 0.75rem;
  text-transform: uppercase;
}

.tabela tbody tr:last-child td {
  border-bottom: none;
}

.pts-destaque {
  font-weight: 700;
  color: var(--verde-claro);
}

.vazio {
  padding: 28px;
  text-align: center;
  color: var(--texto-suave);
}