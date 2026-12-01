:root {
  --bg-gradiente: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  --card-fundo: rgba(255, 255, 255, 0.06);
  --card-borda: rgba(255, 255, 255, 0.14);
  --texto-principal: #f8fafc;
  --texto-secundario: #94a3b8;
  --destaque: #38bdf8;
  --destaque-hover: #0284c7;
  --raio: 16px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg-gradiente);
  color: var(--texto-principal);
}

.perfil-card {
  width: 100%;
  max-width: 360px;
  padding: 28px 24px;
  border-radius: var(--raio);
  background: var(--card-fundo);
  border: 1px solid var(--card-borda);
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
  text-align: center;
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.perfil-card:hover {
  transform: translateY(-4px);
  border-color: rgba(56, 189, 248, 0.45);
}

.perfil-avatar {
  width: 84px;
  height: 84px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--destaque), #818cf8);
  display: grid;
  place-items: center;
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
}

.perfil-nome {
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.perfil-cargo {
  font-size: 0.92rem;
  color: var(--destaque);
  margin-bottom: 14px;
}

.perfil-bio {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--texto-secundario);
  margin-bottom: 22px;
}

.perfil-acoes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.btn {
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.btn-primario {
  background-color: var(--destaque);
  color: #0f172a;
  border: none;
}

.btn-primario:hover {
  background-color: var(--destaque-hover);
  color: #ffffff;
}

.btn-secundario {
  background-color: transparent;
  color: var(--texto-principal);
  border: 1px solid var(--card-borda);
}

.btn-secundario:hover {
  background-color: rgba(255, 255, 255, 0.08);
}