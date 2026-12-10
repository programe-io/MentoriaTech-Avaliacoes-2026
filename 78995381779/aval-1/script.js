index%20(1).html
/* 1. Estilos gerais */
:root {
  --laranja: #ffb32c;
  --escuro: #172923;
  --verde: #22634b;
  --papel: #faf9f5;
  --borda: #dedfd6;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 20px;
}

body {
  margin: 0;
  background: var(--papel);
  color: var(--escuro);
  font-family: Arial, sans-serif;
  line-height: 1.7;
}

a {
  color: inherit;
  text-underline-offset: 4px;
}

a:hover {
  color: var(--verde);
}

a:focus-visible,
summary:focus-visible {
  outline: 3px solid #2765cb;
  outline-offset: 5px;
}

.container {
  width: min(1120px, calc(100% - 40px));
  margin: auto;
}

.pular {
  position: absolute;
  top: -80px;
  left: 20px;
  background: white;
  padding: 12px;
  z-index: 5;
}

.pular:focus {
  top: 10px;
}

/* 2. Cabeçalho e menu */
header {
  background: var(--laranja);
}

.topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  gap: 20px;
  border-bottom: 1px solid #17292340;
}

.marca {
  text-decoration: none;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -1px;
}

.edicao {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.hero {
  padding: 55px 0 60px;
  max-width: 780px;
}

.etiqueta {
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 2px;
}

h1 {
  font-size: clamp(38px, 6.5vw, 76px);
  line-height: 1.04;
  letter-spacing: -3px;
  margin: 18px 0;
}

.hero p {
  max-width: 510px;
  margin: 0;
  font-size: 18px;
}

nav {
  background: var(--escuro);
  color: white;
}

nav .container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 30px;
}

nav a {
  text-decoration: none;
  padding: 15px 0;
  font-size: 14px;
}

nav a:hover {
  color: var(--laranja);
}

/* 3. Conteúdo principal */
.row {
  display: flex;
  align-items: flex-start;
  gap: 48px;
  padding-block: 45px 65px;
}

main {
  flex: 1;
  min-width: 0;
}

aside {
  flex: 0 0 260px;
}

.secao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--borda);
  margin-bottom: 26px;
  padding-bottom: 12px;
  gap: 12px;
}

.secao h2 {
  margin: 0;
  font-size: 21px;
}

.secao span {
  font-size: 12px;
  color: #54645c;
}

article {
  margin-bottom: 36px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--borda);
}

.categoria {
  font-size: 11px;
  letter-spacing: 1.5px;
  color: var(--verde);
  text-transform: uppercase;
  font-weight: bold;
}

h2, h3 {
  line-height: 1.25;
}

article h3 {
  font-size: clamp(25px, 3vw, 33px);
  letter-spacing: -.7px;
  margin: 10px 0;
}

.meta {
  font-size: 12px;
  color: #54645c;
  margin-bottom: 20px;
}

article p {
  color: #425249;
}

summary {
  cursor: pointer;
  font-weight: bold;
  color: var(--verde);
  width: fit-content;
  padding: 8px 0;
}

details[open] {
  background: #f0f2eb;
  padding: 12px 18px;
  border-radius: 8px;
}

code {
  background: #e2e7de;
  padding: 2px 5px;
  border-radius: 3px;
  overflow-wrap: anywhere;
}

/* 4. Imagens */
.foto-post {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 8px;
  background: #e3eadd;
}

.foto-perfil {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%;
}

.gostos {
  padding-left: 20px;
  font-size: 14px;
}

h1, h2, h3, p, a {
  overflow-wrap: break-word;
}

@media(max-width:760px) {
  .foto-post {
    height: 210px;
  }
}

/* 5. Perfil e informações */
.perfil {
  border: 1px solid var(--borda);
  padding: 25px;
  border-radius: 8px;
  background: white;
}

aside h2 {
  font-size: 21px;
  margin: 18px 0 12px;
}

aside p {
  font-size: 14px;
  color: #54645c;
}

.links {
  list-style: none;
  padding: 0;
}

.links li {
  border-bottom: 1px solid var(--borda);
}

.links a {
  display: block;
  padding: 12px 0;
  text-decoration: none;
  font-size: 14px;
}

.nota {
  padding: 20px;
  border-radius: 8px;
  background: #f6e9cc;
  margin-top: 25px;
}

.nota h3 {
  margin: 0 0 10px;
  font-size: 17px;
}

.nota p {
  margin: 0;
}

/* 6. Rodapé */
footer {
  border-top: 1px solid var(--borda);
  background: #ecefe7;
}

footer .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding-block: 25px;
  font-size: 13px;
}

/* 7. Responsividade */
@media (max-width:760px) {
  .row {
    flex-direction: column;
    gap: 25px;
    padding-top: 28px;
  }

  main, aside {
    width: 100%;
    flex: auto;
  }

  .hero {
    padding: 35px 0 40px;
  }

  .edicao {
    letter-spacing: 1px;
    font-size: 10px;
  }

  h1 {
    letter-spacing: -1.7px;
  }

  footer .container {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }
}

@media (max-width:380px) {
  .container {
    width: calc(100% - 28px);
  }

  .topo {
    flex-wrap: wrap;
    gap: 4px;
  }

  nav .container {
    gap: 20px;
  }

  .secao {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion:reduce) {
  html {
    scroll-behavior: auto;
  }
}