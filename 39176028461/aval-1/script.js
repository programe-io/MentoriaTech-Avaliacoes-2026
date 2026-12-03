/* ==========================================================
   Estilo da página
   ========================================================== */

/* ----------------------------------------------------------
   MUDE AQUI: as cores da sua página.
   Troque só o código da cor (ex.: #1f5eff). Dica: procure
   "seletor de cores" no Google para escolher a sua.
   ---------------------------------------------------------- */
:root {
  --fundo: #eef2f6;          /* MUDE AQUI: cor do fundo da página */
  --destaque: #1f5eff;       /* MUDE AQUI: cor dos botões e destaques */
  --destaque-hover: #1747c9; /* cor do botão quando o mouse passa por cima */

  /* Daqui para baixo não precisa mudar */
  --superficie: #ffffff;
  --texto: #1c2733;
  --texto-suave: #6b7a8c;
  --borda: #d5dde6;
  --perigo: #d23a3a;
  --ok: #1f9d6b;
  --aviso: #c27a0a;
  --raio: 10px;
  --sombra: 0 1px 2px rgba(28, 39, 51, 0.06), 0 6px 20px rgba(28, 39, 51, 0.06);
}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  padding: 48px 16px;
  background: var(--fundo);
  color: var(--texto);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
}

main { max-width: 900px; margin: 0 auto; }

h1 { margin: 0 0 8px; font-size: 1.9rem; letter-spacing: -0.02em; }
h2 { margin: 0 0 16px; font-size: 1.15rem; }

#subtitulo { margin: 0 0 24px; color: var(--texto-suave); }

/* ---------- Cards ---------- */
.card {
  margin-bottom: 24px;
  padding: 24px;
  background: var(--superficie);
  border: 1px solid var(--borda);
  border-radius: var(--raio);
  box-shadow: var(--sombra);
}

/* ---------- Formulário ---------- */
form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  align-items: end;
}

form + form { margin-top: 16px; }

.campo { display: flex; flex-direction: column; gap: 6px; }
.campo-grande { grid-column: span 2; }

label { font-size: 0.875rem; font-weight: 600; }

input, select {
  width: 100%;
  padding: 11px 12px;
  background: var(--superficie);
  color: var(--texto);
  border: 1px solid var(--borda);
  border-radius: var(--raio);
  font: inherit;
}

input::placeholder { color: var(--texto-suave); }

input:focus, select:focus {
  outline: none;
  border-color: var(--destaque);
  box-shadow: 0 0 0 3px rgba(31, 94, 255, 0.2);
}

input.invalido, select.invalido { border-color: var(--perigo); }

button {
  padding: 11px 20px;
  border: 0;
  border-radius: var(--raio);
  background: var(--destaque);
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}

button:hover { background: var(--destaque-hover); }

#erro { margin: 16px 0 0; color: var(--perigo); font-size: 0.875rem; }

/* ---------- Resumo ---------- */
.resumo { display: flex; gap: 24px; flex-wrap: wrap; margin: 0 0 16px; color: var(--texto-suave); }
.resumo strong { color: var(--texto); }

/* ---------- Tabela ---------- */
.tabela-wrapper { overflow-x: auto; }

table { width: 100%; border-collapse: collapse; white-space: nowrap; }

th, td { padding: 12px 14px; text-align: left; border-bottom: 1px solid var(--borda); }

th { color: var(--texto-suave); font-size: 0.8rem; font-weight: 600; }

tbody tr:last-child td { border-bottom: 0; }

td.vazio { padding: 28px 14px; text-align: center; color: var(--texto-suave); }

tr.concluida td:not(.acoes) { color: var(--texto-suave); text-decoration: line-through; }
tr.concluida td .selo { text-decoration: none; }

/* ---------- Selos ---------- */
.selo {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

.selo.alta      { color: var(--perigo); background: rgba(210, 58, 58, 0.15); }
.selo.media     { color: var(--aviso);  background: rgba(194, 122, 10, 0.15); }
.selo.baixa     { color: var(--ok);     background: rgba(31, 157, 107, 0.15); }
.selo.andamento { color: var(--destaque); background: rgba(31, 94, 255, 0.12); }
.selo.feita     { color: var(--ok);     background: rgba(31, 157, 107, 0.15); }

/* ---------- Botões da tabela ---------- */
td.acoes { display: flex; gap: 6px; }

td.acoes button {
  padding: 5px 12px;
  font-size: 0.85rem;
  font-weight: 500;
  background: transparent;
  color: var(--destaque);
  border: 1px solid var(--destaque);
}

td.acoes button:hover { background: var(--destaque); color: #fff; }

/* ---------- Telas pequenas ---------- */
@media (max-width: 640px) {
  body { padding: 28px 12px; }
  .campo-grande { grid-column: auto; }
  .card { padding: 18px; }
}
