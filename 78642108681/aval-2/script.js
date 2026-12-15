HTML
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFABIzvzg2QoBAXTZjVk73zd6Q_IqskKTz6m0caOHGWSW2wcsQ6h1svFc&s=10" alt=>
  <title>Cristiano Ronaldo — Página Básica</title>
  <style>
    :root {
      --bg: #120d10;
      --card: #1f161b;
      --text: #f8fafc;
      --muted: #cbd5e1;
      --accent: #f59e0b;
      --border: #3b2832;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }

    header {
      background-color: var(--card);
      border-bottom: 1px solid var(--border);
      padding: 2rem 1rem;
      text-align: center;
    }

    header h1 {
      font-size: 2.2rem;
      color: var(--accent);
      margin-bottom: 0.4rem;
    }

    header p {
      color: var(--muted);
    }

    nav {
      background-color: #181014;
      border-bottom: 1px solid var(--border);
      padding: 0.75rem 1rem;
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    nav a {
      color: var(--text);
      text-decoration: none;
      font-weight: bold;
      font-size: 0.95rem;
    }

    nav a:hover {
      color: var(--accent);
    }

    main {
      max-width: 860px;
      margin: 2rem auto;
      padding: 0 1rem;
      display: grid;
      gap: 1.5rem;
    }

    section {
      background-color: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.5rem;
    }

    h2 {
      color: var(--accent);
      margin-bottom: 0.75rem;
      font-size: 1.35rem;
    }

    ul {
      padding-left: 1.25rem;
    }

    li {
      margin-bottom: 0.4rem;
      color: var(--muted);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 0.5rem;
    }

    th, td {
      border: 1px solid var(--border);
      padding: 0.65rem;
      text-align: left;
    }

    th {
      background-color: #2c1e26;
      color: var(--accent);
    }

    td {
      color: var(--muted);
    }

    footer {
      text-align: center;
      padding: 1.5rem 1rem;
      color: var(--muted);
      font-size: 0.9rem;
      border-top: 1px solid var(--border);
      margin-top: 2rem;
    }
  </style>
</head>
<body>
  <header>
    <h1>Cristiano Ronaldo</h1>
    <p>Projeto HTML básico de perfil esportivo e carreira</p>
  </header>

  <nav>
    <a href="#sobre">Sobre</a>
    <a href="#clubes">Clubes</a>
    <a href="#estilo">Estilo de jogo</a>
  </nav>

  <main>
    <section id="sobre">
      <h2>Sobre</h2>
      <p>
        Cristiano Ronaldo dos Santos Aveiro é um futebolista português reconhecido pela
        potência física, impulsão aérea, finalização com ambas as pernas e longevidade como
        um dos maiores artilheiros da história do futebol.
      </p>
    </section>

    <section id="clubes">
      <h2>Clubes na carreira profissional</h2>
      <table>
        <thead>
          <tr>
            <th>Clube</th>
            <th>País</th>
            <th>Período</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sporting CP</td>
            <td>Portugal</td>
            <td>2002–2003</td>
          </tr>
          <tr>
            <td>Manchester United</td>
            <td>Inglaterra</td>
            <td>2003–2009 / 2021–2022</td>
          </tr>
          <tr>
            <td>Real Madrid</td>
            <td>Espanha</td>
            <td>2009–2018</td>
          </tr>
          <tr>
            <td>Juventus</td>
            <td>Itália</td>
            <td>2018–2021</td>
          </tr>
          <tr>
            <td>Al-Nassr</td>
            <td>Arábia Saudita</td>
            <td>2023–presente</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section id="estilo">
      <h2>Características em campo</h2>
      <ul>
        <li>Finalização letal dentro e fora da área com o pé direito e o esquerdo.</li>
        <li>Jogo aéreo dominante com impulsão acima da média.</li>
        <li>Posicionamento ofensivo, velocidade em contra-ataques e cobranças de pênalti e falta.</li>
      </ul>
    </section>
  </main>

  <footer>
    Projeto educacional em HTML e CSS — Cristiano Ronaldo
  </footer>
</body>
</html>