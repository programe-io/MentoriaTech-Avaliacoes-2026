Entrar
Cadastre-se grátis
boa tarde chat

Boa tarde! 😊 Como posso te ajudar hoje? Espero que seu dia esteja sendo ótimo! 🌷


faca um projeto com esses seguintes codigos aqui HTML,CSS E JAVA SCRIPT

Claro! 😊 Vou desenvolver um projeto utilizando HTML, CSS e JavaScript, com código organizado, visual moderno e funcionalidades interativas.

Só preciso saber uma coisa: qual tipo de projeto você deseja criar?

Algumas ideias:

🌐 Site institucional (empresa ou negócio).

🛒 Loja virtual (produtos, carrinho e compras).

📚 Sistema escolar (alunos, notas e professores).

💰 Sistema financeiro (controle de despesas e receitas).

📅 Agenda de compromissos.

🎮 Jogo interativo.

🔐 Tela de login e cadastro.

📊 Dashboard administrativo.

Ou, se preferir, pode me dizer sua própria ideia.

Vou entregar os três códigos separados: index.html, style.css e script.js, prontos para utilizar no Visual Studio Code. 🚀


Para montar o projeto com HTML, CSS e JavaScript, uma opção é criar um site pela IA.
Saiba mais


SITE123
Crie seu site pelo chat
Descreva seu negócio e a IA cria páginas, textos, imagens e layout para você.
Anúncio

DE DASHBOARD ADMINISTRATIVO

Perfeito! 🚀 Vamos criar um Dashboard Administrativo Profissional, utilizando HTML, CSS e JavaScript, com aparência moderna, elegante e responsiva.

O projeto terá um painel administrativo com indicadores, gráficos, menu lateral e gerenciamento de informações.

Projeto: Dashboard Administrativo
Ublod - Admin Dashboard by Ananto Nugroho Putra for Korsa  on Dribbble
 
HTML5
CSS3
JavaScript
Responsivo
1. Funcionalidades do projeto
Menu lateral de navegação.

Painel inicial com resumo administrativo.

Indicadores de faturamento, clientes e vendas.

Gráficos estatísticos.

Tabela de usuários cadastrados.

Pesquisa de usuários.

Botão para adicionar novos usuários.

Notificações.

Layout adaptável para celular e computador.

2. Estrutura de pastas
Crie uma pasta chamada dashboard-administrativo e organize assim:


text
dashboard-administrativo/
│
├── index.html
├── style.css
└── script.js
3. Código HTML — index.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Administrativo</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

    <aside class="sidebar">
        <h2>Admin<span>Pro</span></h2>

        <nav>
            <a href="#" class="active">🏠 Dashboard</a>
            <a href="#usuarios">👥 Usuários</a>
            <a href="#vendas">🛒 Vendas</a>
            <a href="#relatorios">📊 Relatórios</a>
            <a href="#configuracoes">⚙️ Configurações</a>
        </nav>

        <div class="logout">
            <a href="#">🚪 Sair</a>
        </div>
    </aside>

    <main class="main-content">

        <header>
            <div>
                <h1>Dashboard</h1>
                <p>Bem-vindo ao painel administrativo!</p>
            </div>

            <div class="profile">
                <span>🔔</span>
                <strong>Administrador</strong>
            </div>
        </header>

        <section class="cards">

            <div class="card">
                <h3>Faturamento</h3>
                <h2>R\$ 25.800</h2>
                <p>+12% este mês</p>
            </div>

            <div class="card">
                <h3>Clientes</h3>
                <h2>1.250</h2>
                <p>+8% este mês</p>
            </div>

            <div class="card">
                <h3>Vendas</h3>
                <h2>850</h2>
                <p>+15% este mês</p>
            </div>

            <div class="card">
                <h3>Pedidos</h3>
                <h2>320</h2>
                <p>+5% este mês</p>
            </div>

        </section>

        <section class="charts" id="relatorios">

            <div class="chart-box">
                <h3>Desempenho de vendas</h3>
                <canvas id="salesChart"></canvas>
            </div>

            <div class="chart-box">
                <h3>Distribuição de vendas</h3>
                <canvas id="pieChart"></canvas>
            </div>

        </section>

        <section class="users" id="usuarios">

            <div class="users-header">
                <h2>Usuários cadastrados</h2>
                <button onclick="addUser()">+ Novo usuário</button>
            </div>

            <input
                type="text"
                id="search"
                placeholder="Pesquisar usuário..."
            >

            <table>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Ação</th>
                    </tr>
                </thead>

                <tbody id="userTable">
                    <tr>
                        <td>João Silva</td>
                        <td>joao@email.com</td>
                        <td><span class="status">Ativo</span></td>
                        <td><button class="delete" onclick="deleteUser(this)">Excluir</button></td>
                    </tr>

                    <tr>
                        <td>Maria Santos</td>
                        <td>maria@email.com</td>
                        <td><span class="status">Ativo</span></td>
                        <td><button class="delete" onclick="deleteUser(this)">Excluir</button></td>
                    </tr>

                    <tr>
                        <td>Pedro Costa</td>
                        <td>pedro@email.com</td>
                        <td><span class="status">Ativo</span></td>
                        <td><button class="delete" onclick="deleteUser(this)">Excluir</button></td>
                    </tr>
                </tbody>
            </table>

        </section>

        <footer>
            <p>© 2026 AdminPro - Todos os direitos reservados.</p>
        </footer>

    </main>

    <script src="script.js"></script>
</body>
</html>
4. Código CSS — style.css

css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
\}

body {
    display: flex;
    background: #f4f6fa;
    color: #333;
\}

/* MENU LATERAL */

.sidebar {
    width: 250px;
    height: 100vh;
    background: #172554;
    color: white;
    padding: 30px 20px;
    position: fixed;
    display: flex;
    flex-direction: column;
\}

.sidebar h2 {
    margin-bottom: 40px;
    font-size: 25px;
\}

.sidebar h2 span {
    color: #38bdf8;
\}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 15px;
\}

.sidebar a {
    text-decoration: none;
    color: #cbd5e1;
    padding: 13px;
    border-radius: 8px;
    transition: 0.3s;
\}

.sidebar a:hover,
.sidebar a.active {
    background: #2563eb;
    color: white;
\}

.logout {
    margin-top: auto;
\}

/* CONTEÚDO */

.main-content {
    margin-left: 250px;
    padding: 30px;
    width: calc(100% - 250px);
\}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
\}

header h1 {
    font-size: 28px;
\}

header p {
    color: #777;
    margin-top: 8px;
\}

.profile {
    display: flex;
    align-items: center;
    gap: 15px;
\}

/* CARDS */

.cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
\}

.card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
\}

.card h3 {
    color: #777;
    font-size: 15px;
\}

.card h2 {
    margin: 15px 0;
    font-size: 25px;
    color: #172554;
\}

.card p {
    color: #16a34a;
    font-size: 13px;
\}

/* GRÁFICOS */

.charts {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    margin-top: 30px;
\}

.chart-box {
    background: white;
    padding: 25px;
    border-radius: 12px;
    min-width: 0;
\}

.chart-box h3 {
    margin-bottom: 20px;
\}

/* USUÁRIOS */

.users {
    background: white;
    padding: 25px;
    border-radius: 12px;
    margin-top: 30px;
    overflow-x: auto;
\}

.users-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 10px;
\}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 11px 16px;
    border-radius: 7px;
    cursor: pointer;
\}

button:hover {
    background: #1d4ed8;
\}

#search {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 7px;
    margin-bottom: 20px;
\}

table {
    width: 100%;
    border-collapse: collapse;
    min-width: 550px;
\}

th, td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #eee;
\}

th {
    color: #64748b;
\}

.status {
    background: #dcfce7;
    color: #15803d;
    padding: 6px 12px;
    border-radius: 20px;
\}

.delete {
    background: #ef4444;
    padding: 8px 12px;
\}

.delete:hover {
    background: #dc2626;
\}

footer {
    text-align: center;
    margin-top: 30px;
    color: #888;
\}

/* RESPONSIVIDADE */

@media (max-width: 1000px) {
    .cards {
        grid-template-columns: repeat(2, 1fr);
    \}

    .charts {
        grid-template-columns: 1fr;
    \}
\}

@media (max-width: 650px) {
    .sidebar {
        width: 75px;
        padding: 20px 8px;
    \}

    .sidebar h2 {
        font-size: 0;
    \}

    .sidebar h2 span {
        font-size: 18px;
    \}

    .sidebar nav a,
    .logout a {
        font-size: 0;
        text-align: center;
    \}

    .main-content {
        margin-left: 75px;
        width: calc(100% - 75px);
        padding: 15px;
    \}

    header {
        align-items: flex-start;
        gap: 10px;
    \}

    .profile strong {
        display: none;
    \}

    .cards {
        grid-template-columns: 1fr;
    \}

    .users-header {
        flex-direction: column;
        align-items: flex-start;
    \}
\}
5. Código JavaScript — script.js

javascript

/* GRÁFICO DE VENDAS */

const sales = document.getElementById("salesChart");

new Chart(sales, {
    type: "line",

    data: {
        labels: [
            "Jan", "Fev", "Mar",
            "Abr", "Mai", "Jun"
        ],

        datasets: [{
            label: "Vendas",
            data: [120, 190, 150, 250, 220, 350],
            borderColor: "#2563eb",
            backgroundColor: "rgba(37,99,235,0.15)",
            fill: true,
            tension: 0.4
        \}]
    \},

    options: {
        responsive: true,
        maintainAspectRatio: true
    \}
\});


/* GRÁFICO DE DISTRIBUIÇÃO */

const pie = document.getElementById("pieChart");

new Chart(pie, {
    type: "doughnut",

    data: {
        labels: ["Produtos", "Serviços", "Outros"],

        datasets: [{
            data: [55, 30, 15],
            backgroundColor: [
                "#2563eb",
                "#38bdf8",
                "#f59e0b"
            ]
        \}]
    \},

    options: {
        responsive: true,
        maintainAspectRatio: true
    \}
\});


/* ADICIONAR USUÁRIO */

function addUser() {

    const name = prompt("Digite o nome do usuário:");

    if (!name || !name.trim()) {
        alert("Nome inválido!");
        return;
    \}

    const email = prompt("Digite o email do usuário:");

    if (!email || !email.trim()) {
        alert("Email inválido!");
        return;
    \}

    const table = document.getElementById("userTable");

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name.trim();

    const emailCell = document.createElement("td");
    emailCell.textContent = email.trim();

    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = "Ativo";
    statusCell.appendChild(status);

    const actionCell = document.createElement("td");
    const button = document.createElement("button");

    button.className = "delete";
    button.textContent = "Excluir";
    button.onclick = function() {
        deleteUser(button);
    \};

    actionCell.appendChild(button);

    row.append(
        nameCell,
        emailCell,
        statusCell,
        actionCell
    );

    table.appendChild(row);

    alert("Usuário cadastrado com sucesso!");

\}


/* EXCLUIR USUÁRIO */

function deleteUser(button) {

    const confirmation = confirm(
        "Deseja realmente excluir este usuário?"
    );

    if (confirmation) {
        button.closest("tr").remove();
    \}

\}


/* PESQUISAR USUÁRIO */

document.getElementById("search")
.addEventListener("input", function() {

    const search = this.value.toLowerCase();

    const rows = document.querySelectorAll(
        "#userTable tr"
    );

    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        row.style.display = text.includes(search)
            ? ""
            : "none";

    \});

\});
6. Resultado esperado
17 Free React Admin Dashboard Templates 2024 (Handpicked)
 
Browse thousands of User Management Dashboard images for design inspiration | Dribbble
 
Material Dashboard 2 by Creative Tim

 
Ao executar o projeto, você terá:

Um painel administrativo com indicadores.

Dois gráficos interativos.

Cadastro de usuários.

Exclusão de usuários.

Pesquisa automática na tabela.

Interface adaptável para dispositivos móveis.

Observação: este é um projeto demonstrativo. Os dados dos indicadores e gráficos são fictícios, e os usuários adicionados não ficam salvos após atualizar a página. Para uso real, será necessário integrar um banco de dados e autenticação.

7. Como executar
Abra o Visual Studio Code.

Crie os três arquivos indicados.

Cole cada código no arquivo correspondente.

Salve os arquivos.

Abra o index.html no navegador.

A biblioteca Chart.js será carregada pela internet.

Próximo passo: podemos transformar esse projeto em um sistema administrativo mais completo, com login e senha, banco de dados, cadastro de funcionários, controle financeiro e relatórios reais.


Para um dashboard administrativo, uma plataforma no-code pode ajudar a gerar o app.
Saiba mais


Emergent Labs
Build a Real App — No Code, No Devs
From plain-language prompt to live full-stack app in minutes. Start for \$1.
Anúncio

AGORA COÇOQUE COM SITE INSTITUCIONAL DE EMPRESAS OU NEGOCIOS

Perfeito! Vamos transformar o projeto em um site institucional profissional para empresas e negócios, mantendo HTML, CSS e JavaScript.

A ideia é criar um site moderno para apresentar uma empresa, divulgar seus serviços, conquistar clientes e receber solicitações de orçamento.

Projeto: Site Institucional Empresarial
20 Best Business WordPress Themes - Hongkiat
 
HTML5
CSS3
JavaScript
Design responsivo
1. O que terá no site?
Página inicial com apresentação da empresa.

Menu de navegação.

Seção sobre a empresa.

Apresentação dos serviços.

Diferenciais da empresa.

Depoimentos de clientes.

Formulário de contato.

Botão de WhatsApp.

Rodapé institucional.

Layout para computador e celular.

2. Estrutura dos arquivos

text
site-empresarial/
│
├── index.html
├── style.css
└── script.js
3. HTML — index.html

<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Inova Business | Soluções Empresariais</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <!-- MENU -->

    <header>
        <nav class="navbar">

            <div class="logo">
                INOVA<span>BUSINESS</span>
            </div>

            <button class="menu-toggle" id="menuToggle"
                aria-label="Abrir menu" aria-expanded="false">
                ☰
            </button>

            <ul class="nav-links" id="navLinks">
                <li><a href="#inicio">Início</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#clientes">Clientes</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>

        </nav>
    </header>


    <!-- INÍCIO -->

    <section class="hero" id="inicio">

        <div class="hero-content">

            <h1>
                Transformamos ideias em
                <span>grandes negócios.</span>
            </h1>

            <p>
                Soluções inteligentes para ajudar sua empresa
                a crescer, inovar e conquistar novos resultados.
            </p>

            <a href="#contato" class="btn">
                Solicitar orçamento
            </a>

        </div>

    </section>


    <!-- SOBRE -->

    <section class="about" id="sobre">

        <div class="about-image">
            <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                alt="Equipe trabalhando em uma empresa">
        </div>

        <div class="about-content">

            <h2>Sobre nossa empresa</h2>

            <p>
                A Inova Business é uma empresa comprometida
                com a excelência, inovação e desenvolvimento
                de soluções empresariais.
            </p>

            <p>
                Trabalhamos para oferecer serviços de qualidade,
                construindo relacionamentos duradouros com
                nossos clientes e parceiros.
            </p>

            <a href="#servicos" class="btn">
                Conheça nossos serviços
            </a>

        </div>

    </section>


    <!-- SERVIÇOS -->

    <section class="services" id="servicos">

        <div class="section-title">
            <h2>Nossos serviços</h2>
            <p>Conheça algumas das nossas soluções.</p>
        </div>

        <div class="service-container">

            <div class="service-card">
                <div class="service-icon">💼</div>
                <h3>Consultoria</h3>
                <p>
                    Estratégias inteligentes para melhorar
                    os resultados da sua empresa.
                </p>
            </div>

            <div class="service-card">
                <div class="service-icon">💻</div>
                <h3>Tecnologia</h3>
                <p>
                    Soluções digitais modernas para
                    transformar seu negócio.
                </p>
            </div>

            <div class="service-card">
                <div class="service-icon">📈</div>
                <h3>Marketing</h3>
                <p>
                    Estratégias para fortalecer sua marca
                    e conquistar novos clientes.
                </p>
            </div>

        </div>

    </section>


    <!-- DIFERENCIAIS -->

    <section class="differentials">

        <h2>Por que escolher nossa empresa?</h2>

        <div class="differential-container">

            <div>
                <h3>✓ Qualidade</h3>
                <p>Compromisso com a excelência.</p>
            </div>

            <div>
                <h3>✓ Inovação</h3>
                <p>Soluções modernas e eficientes.</p>
            </div>

            <div>
                <h3>✓ Atendimento</h3>
                <p>Relacionamento próximo com clientes.</p>
            </div>

        </div>

    </section>


    <!-- CLIENTES -->

    <section class="testimonials" id="clientes">

        <div class="section-title">
            <h2>O que nossos clientes dizem</h2>
            <p>Relacionamentos construídos com confiança.</p>
        </div>

        <div class="testimonial-card">

            <p>
                "Excelente atendimento e profissionais
                comprometidos. Uma ótima experiência!"
            </p>

            <h3>Mariana Oliveira</h3>
            <span>Cliente</span>

        </div>

    </section>


    <!-- CONTATO -->

    <section class="contact" id="contato">

        <div class="section-title">
            <h2>Entre em contato</h2>
            <p>Estamos prontos para atender você.</p>
        </div>

        <form id="contactForm">

            <input
                type="text"
                id="name"
                placeholder="Seu nome"
                required>

            <input
                type="email"
                id="email"
                placeholder="Seu email"
                required>

            <input
                type="text"
                id="subject"
                placeholder="Assunto"
                required>

            <textarea
                id="message"
                placeholder="Digite sua mensagem"
                required></textarea>

            <button type="submit" class="btn">
                Enviar mensagem
            </button>

        </form>

    </section>


    <!-- RODAPÉ -->

    <footer>

        <h2>INOVA BUSINESS</h2>

        <p>
            Transformando negócios através da inovação.
        </p>

        <div class="social">
            <a href="#contato">Contato</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#servicos">Serviços</a>
        </div>

        <p class="copyright">
            © 2026 Inova Business. Todos os direitos reservados.
        </p>

    </footer>

    <!-- WHATSAPP -->

    <a
        href="https://wa.me/5500000000000"
        class="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp">
        ☎
    </a>


    <script src="script.js"></script>

</body>
</html>
4. CSS — style.css

css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
\}

html {
    scroll-behavior: smooth;
\}

body {
    background: #fff;
    color: #222;
\}

/* MENU */

header {
    background: #0b1f3a;
    padding: 20px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
\}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
\}

.logo {
    color: white;
    font-size: 25px;
    font-weight: bold;
\}

.logo span {
    color: #38bdf8;
\}

.nav-links {
    display: flex;
    gap: 30px;
    list-style: none;
\}

.nav-links a {
    text-decoration: none;
    color: white;
    transition: .3s;
\}

.nav-links a:hover {
    color: #38bdf8;
\}

.menu-toggle {
    display: none;
    background: transparent;
    color: white;
    font-size: 25px;
\}

/* INÍCIO */

.hero {
    min-height: 550px;
    display: flex;
    align-items: center;
    padding: 70px 10%;

    background:
    linear-gradient(
        90deg,
        rgba(5,20,40,.95),
        rgba(5,20,40,.65)
    ),
    url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600")
    center/cover;
\}

.hero-content {
    max-width: 650px;
    color: white;
\}

.hero h1 {
    font-size: 48px;
    margin-bottom: 25px;
\}

.hero h1 span {
    color: #38bdf8;
\}

.hero p {
    font-size: 18px;
    line-height: 1.7;
    margin-bottom: 30px;
\}

.btn {
    display: inline-block;
    background: #0284c7;
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 6px;
    text-decoration: none;
    cursor: pointer;
    transition: .3s;
\}

.btn:hover {
    background: #0369a1;
    transform: translateY(-3px);
\}

/* SOBRE */

.about {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    padding: 90px 10%;
    align-items: center;
\}

.about-image img {
    width: 100%;
    border-radius: 12px;
\}

.about-content h2 {
    font-size: 32px;
    color: #0b1f3a;
    margin-bottom: 20px;
\}

.about-content p {
    line-height: 1.8;
    color: #666;
    margin-bottom: 20px;
\}

/* SERVIÇOS */

.services {
    padding: 80px 10%;
    background: #f4f8fc;
\}

.section-title {
    text-align: center;
    margin-bottom: 45px;
\}

.section-title h2 {
    color: #0b1f3a;
    font-size: 32px;
    margin-bottom: 12px;
\}

.section-title p {
    color: #777;
\}

.service-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
\}

.service-card {
    background: white;
    padding: 35px 25px;
    text-align: center;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0,0,0,.05);
    transition: .3s;
\}

.service-card:hover {
    transform: translateY(-8px);
\}

.service-icon {
    font-size: 45px;
    margin-bottom: 20px;
\}

.service-card h3 {
    color: #0b1f3a;
    margin-bottom: 15px;
\}

.service-card p {
    color: #777;
    line-height: 1.7;
\}

/* DIFERENCIAIS */

.differentials {
    background: #0b1f3a;
    color: white;
    padding: 80px 10%;
    text-align: center;
\}

.differentials h2 {
    font-size: 30px;
    margin-bottom: 40px;
\}

.differential-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
\}

.differential-container h3 {
    color: #38bdf8;
    margin-bottom: 12px;
\}

.differential-container p {
    color: #ddd;
\}

/* DEPOIMENTOS */

.testimonials {
    padding: 80px 10%;
    background: #f4f8fc;
\}

.testimonial-card {
    max-width: 600px;
    margin: auto;
    background: white;
    padding: 35px;
    text-align: center;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0,0,0,.05);
\}

.testimonial-card p {
    line-height: 1.8;
    color: #555;
    margin-bottom: 20px;
\}

.testimonial-card h3 {
    color: #0b1f3a;
\}

.testimonial-card span {
    color: #0284c7;
\}

/* CONTATO */

.contact {
    padding: 80px 10%;
\}

.contact form {
    max-width: 600px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
\}

.contact input,
.contact textarea {
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 15px;
    outline: none;
\}

.contact input:focus,
.contact textarea:focus {
    border-color: #0284c7;
\}

.contact textarea {
    min-height: 150px;
    resize: vertical;
\}

/* RODAPÉ */

footer {
    background: #0b1f3a;
    color: white;
    text-align: center;
    padding: 45px 20px;
\}

footer h2 {
    margin-bottom: 15px;
\}

.social {
    display: flex;
    justify-content: center;
    gap: 25px;
    margin: 25px 0;
\}

.social a {
    color: #38bdf8;
    text-decoration: none;
\}

.copyright {
    color: #aaa;
    font-size: 13px;
    margin-top: 25px;
\}

/* WHATSAPP */

.whatsapp {
    position: fixed;
    bottom: 25px;
    right: 25px;
    background: #22c55e;
    color: white;
    width: 55px;
    height: 55px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 25px;
    text-decoration: none;
    box-shadow: 0 4px 12px #0003;
\}

/* RESPONSIVIDADE */

@media (max-width: 768px) {

    .menu-toggle {
        display: block;
    \}

    .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: #0b1f3a;
        flex-direction: column;
        padding: 25px;
        gap: 20px;
    \}

    .nav-links.show {
        display: flex;
    \}

    .hero h1 {
        font-size: 35px;
    \}

    .about {
        grid-template-columns: 1fr;
    \}

    .service-container,
    .differential-container {
        grid-template-columns: 1fr;
    \}

\}
5. JavaScript — script.js

javascript

// MENU RESPONSIVO

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

\});

// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    \});

\});

// FORMULÁRIO DE CONTATO

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const phone = "5500000000000";

    const text =
        `Olá! Meu nome é \${name\}.\\n` +
        `Email: \${email\}\\n` +
        `Assunto: \${subject\}\\n` +
        `Mensagem: \${message\}`;

    const whatsappURL =
        `https://wa.me/\${phone\}?text=\${encodeURIComponent(text)\}`;

    window.open(whatsappURL, "_blank");

    contactForm.reset();

\});
6. Visual do resultado
Plano Website Design and Development | Anax Designs
 
Consultflow X Website Page Template for Webflow
 
Crown Consulting | Wix Marketplace | Wix.com

 
7. Personalização para uma empresa real
O projeto está usando o nome fictício Inova Business. Você pode substituir pelo nome de qualquer empresa.

Para deixar o projeto com identidade própria, me diga:

Vamos personalizar o site?

Qual é o ramo da empresa?

Tecnologia e informática

Comércio e vendas

Construção civil

Consultoria empresarial

Clínica e saúde

Outro tipo de negócio
Nome da empresa
Digite o nome da empresa
Estilo visual

Moderno e profissional

Luxuoso e sofisticado

Minimalista

Colorido e criativo
WhatsApp comercial (com DDI e DDD)
Ex.: 5586999999999
Importante: o formulário deste exemplo abre uma conversa no WhatsApp, não envia os dados para um servidor. Substitua os números fictícios pelos dados comerciais reais antes de publicar o site.


Para criar o site institucional de empresas, aqui vai uma ferramenta de site.
Saiba mais


SITE123
Crie seu site pelo chat
Descreva seu negócio e a IA cria páginas, textos, imagens e layout para você.
Anúncio

AGORA coloque com jogos interativos

Vamos deixar o projeto ainda mais interessante! 🎮🚀

Agora vamos criar um site institucional com jogos interativos, utilizando HTML, CSS e JavaScript.

A proposta é transformar o site empresarial em uma experiência divertida, onde os visitantes poderão conhecer a empresa, acessar jogos, acumular pontos e competir por recordes.

Projeto: Inova Games — Site empresarial interativo
WinSphere – Smart Gaming Dashboard for Pro Players. by Ibrahim Khalil ✪ on Dribbble
 
Arcade Portal Home — built with AI on Blink
 
Leaderboard | UI Website Design by Capi Product for Capi Creative on Dribbble

 
HTML5
CSS3
JavaScript
Jogos interativos
1. Jogos que vamos adicionar
Jogo da memória: encontrar pares de cartas iguais.

Jogo da velha: jogar contra o computador.

Quiz empresarial: responder perguntas e ganhar pontos.

Adivinhe o número: descobrir um número secreto.

Sistema de pontuação: acompanhar os pontos conquistados.

Também teremos:

Menu de navegação.

Apresentação institucional.

Área de jogos.

Ranking de pontuação.

Design responsivo.

Botão para reiniciar os jogos.

2. Estrutura dos arquivos
Crie uma pasta chamada inova-games:


text
inova-games/
│
├── index.html
├── style.css
└── script.js
3. HTML — index.html

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Inova Games | Jogos Interativos</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

<header>
    <nav class="navbar">
        <h2>INOVA <span>GAMES</span></h2>

        <button id="menuToggle" class="menu-toggle">☰</button>

        <ul id="navLinks">
            <li><a href="#inicio">Início</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#jogos">Jogos</a></li>
            <li><a href="#ranking">Ranking</a></li>
        </ul>
    </nav>
</header>

<section class="hero" id="inicio">
    <div>
        <h1>Entre no mundo dos <span>jogos!</span></h1>

        <p>
            Divirta-se com nossos jogos interativos,
            desafie seus conhecimentos e conquiste pontos.
        </p>

        <a href="#jogos" class="btn">Começar a jogar</a>
    </div>
</section>

<section class="about" id="sobre">
    <h2>Sobre o projeto</h2>

    <p>
        O Inova Games é uma plataforma de entretenimento
        que reúne jogos educativos, desafios e diversão
        em um único ambiente.
    </p>
</section>

<section class="games" id="jogos">

    <div class="section-title">
        <h2>Nossos jogos</h2>
        <p>Escolha seu desafio favorito!</p>
    </div>

    <div class="game-grid">

        <div class="game-card">
            <div class="game-icon">🧠</div>
            <h3>Jogo da Memória</h3>
            <p>Encontre os pares de cartas iguais.</p>
            <button onclick="openGame('memory')">
                Jogar agora
            </button>
        </div>

        <div class="game-card">
            <div class="game-icon">⭕</div>
            <h3>Jogo da Velha</h3>
            <p>Enfrente o computador neste desafio.</p>
            <button onclick="openGame('tic')">
                Jogar agora
            </button>
        </div>

        <div class="game-card">
            <div class="game-icon">💡</div>
            <h3>Quiz Empresarial</h3>
            <p>Teste seus conhecimentos.</p>
            <button onclick="openGame('quiz')">
                Jogar agora
            </button>
        </div>

        <div class="game-card">
            <div class="game-icon">🔢</div>
            <h3>Adivinhe o Número</h3>
            <p>Descubra o número secreto.</p>
            <button onclick="openGame('guess')">
                Jogar agora
            </button>
        </div>

    </div>

</section>

<!-- ÁREA DOS JOGOS -->

<section class="game-area" id="gameArea">

    <h2 id="gameTitle">Área de jogos</h2>

    <div id="gameContent">
        <p>Escolha um jogo para começar!</p>
    </div>

</section>

<!-- RANKING -->

<section class="ranking" id="ranking">

    <h2>🏆 Ranking de jogadores</h2>

    <p>Seus pontos acumulados:</p>

    <h1 id="totalPoints">0</h1>

    <div class="player">
        <span>⭐ Melhor pontuação</span>
        <strong id="bestPoints">0</strong>
    </div>

    <p class="ranking-note">
        A pontuação fica salva neste navegador.
    </p>

</section>

<footer>
    <h2>INOVA GAMES</h2>

    <p>Conhecimento, diversão e tecnologia!</p>

    <p>© 2026 Inova Games. Todos os direitos reservados.</p>
</footer>

<script src="script.js"></script>

</body>
</html>
4. CSS — style.css

css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
\}

html {
    scroll-behavior: smooth;
\}

body {
    background: #f4f6fc;
    color: #1e293b;
\}

/* MENU */

header {
    background: #111827;
    padding: 20px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
\}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
\}

.navbar h2 {
    color: white;
\}

.navbar h2 span {
    color: #38bdf8;
\}

.navbar ul {
    display: flex;
    gap: 25px;
    list-style: none;
\}

.navbar a {
    color: white;
    text-decoration: none;
\}

.navbar a:hover {
    color: #38bdf8;
\}

.menu-toggle {
    display: none;
    color: white;
    background: transparent;
    font-size: 25px;
    border: 0;
    cursor: pointer;
\}

/* INÍCIO */

.hero {
    min-height: 450px;
    background: linear-gradient(120deg, #111827, #1d4ed8);
    display: flex;
    align-items: center;
    padding: 70px 10%;
    color: white;
\}

.hero h1 {
    font-size: 48px;
    margin-bottom: 20px;
\}

.hero h1 span {
    color: #38bdf8;
\}

.hero p {
    max-width: 600px;
    line-height: 1.8;
    margin-bottom: 30px;
\}

.btn {
    display: inline-block;
    background: #38bdf8;
    color: #111827;
    padding: 15px 25px;
    text-decoration: none;
    border-radius: 8px;
    font-weight: bold;
\}

/* SOBRE */

.about {
    text-align: center;
    padding: 65px 10%;
\}

.about h2 {
    margin-bottom: 20px;
    font-size: 30px;
\}

.about p {
    max-width: 700px;
    margin: auto;
    line-height: 1.8;
    color: #64748b;
\}

/* JOGOS */

.games {
    padding: 70px 8%;
    background: #eaf0fa;
\}

.section-title {
    text-align: center;
    margin-bottom: 40px;
\}

.section-title h2 {
    font-size: 32px;
    margin-bottom: 12px;
\}

.section-title p {
    color: #64748b;
\}

.game-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
\}

.game-card {
    background: white;
    border-radius: 15px;
    padding: 30px 20px;
    text-align: center;
    box-shadow: 0 5px 20px #0000000d;
    transition: .3s;
\}

.game-card:hover {
    transform: translateY(-7px);
\}

.game-icon {
    font-size: 50px;
    margin-bottom: 20px;
\}

.game-card h3 {
    margin-bottom: 12px;
\}

.game-card p {
    color: #64748b;
    min-height: 45px;
    line-height: 1.5;
\}

button {
    cursor: pointer;
    border: none;
\}

.game-card button,
.game-btn {
    background: #2563eb;
    color: white;
    padding: 12px 18px;
    border-radius: 7px;
    margin-top: 18px;
\}

.game-card button:hover,
.game-btn:hover {
    background: #1d4ed8;
\}

/* ÁREA DOS JOGOS */

.game-area {
    padding: 70px 8%;
    text-align: center;
    min-height: 300px;
\}

.game-area h2 {
    margin-bottom: 30px;
    font-size: 30px;
\}

#gameContent {
    max-width: 650px;
    margin: auto;
    background: white;
    border-radius: 15px;
    padding: 30px;
    box-shadow: 0 5px 20px #0000000d;
\}

#gameContent p {
    margin: 12px 0;
\}

#gameContent button {
    margin: 8px;
\}

.memory-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    max-width: 350px;
    margin: 20px auto;
\}

.memory-card {
    height: 75px;
    font-size: 28px;
    background: #1d4ed8;
    color: white;
    border-radius: 10px;
\}

.memory-card:disabled {
    background: #16a34a;
    opacity: 1;
\}

.tic-grid {
    display: grid;
    grid-template-columns: repeat(3, 85px);
    gap: 8px;
    justify-content: center;
    margin: 20px;
\}

.tic-cell {
    height: 85px;
    font-size: 35px;
    background: #dbeafe;
    border-radius: 8px;
    color: #1e3a8a;
\}

.quiz-option {
    display: block;
    width: 100%;
    max-width: 400px;
    margin: 10px auto !important;
\}

#guessInput {
    padding: 12px;
    width: 120px;
    border: 1px solid #ccc;
    border-radius: 7px;
    font-size: 18px;
\}

/* RANKING */

.ranking {
    padding: 65px 10%;
    text-align: center;
    background: #111827;
    color: white;
\}

.ranking h2 {
    margin-bottom: 20px;
\}

.ranking h1 {
    color: #38bdf8;
    font-size: 55px;
    margin: 20px;
\}

.player {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
\}

.ranking-note {
    margin-top: 20px;
    color: #94a3b8;
    font-size: 13px;
\}

/* RODAPÉ */

footer {
    background: #080e19;
    color: white;
    text-align: center;
    padding: 35px 15px;
\}

footer p {
    margin-top: 12px;
    color: #94a3b8;
\}

/* CELULAR */

@media(max-width: 900px) {
    .game-grid {
        grid-template-columns: repeat(2, 1fr);
    \}
\}

@media(max-width: 600px) {

    .menu-toggle {
        display: block;
    \}

    .navbar ul {
        display: none;
        position: absolute;
        top: 65px;
        left: 0;
        width: 100%;
        background: #111827;
        flex-direction: column;
        padding: 25px;
    \}

    .navbar ul.show {
        display: flex;
    \}

    .hero h1 {
        font-size: 34px;
    \}

    .game-grid {
        grid-template-columns: 1fr;
    \}

    .game-area {
        padding: 45px 15px;
    \}

    #gameContent {
        padding: 20px 12px;
    \}
\}
5. JavaScript — script.js
Aqui ficará toda a inteligência do projeto: funcionamento dos jogos, pontuação, reinicialização e armazenamento dos pontos.


javascript

/* =================================
   CONFIGURAÇÕES E PONTUAÇÃO
================================= */

let points = Number(localStorage.getItem("inovaPoints")) || 0;
let best = Number(localStorage.getItem("inovaBest")) || 0;

function updateScore(amount) {
    points += amount;

    if (points > best) {
        best = points;
    \}

    localStorage.setItem("inovaPoints", points);
    localStorage.setItem("inovaBest", best);

    document.getElementById("totalPoints").textContent = points;
    document.getElementById("bestPoints").textContent = best;
\}

updateScore(0);


/* =================================
   MENU RESPONSIVO
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
\});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    \});
\});


/* =================================
   ABRIR JOGOS
================================= */

function openGame(game) {

    const area = document.getElementById("gameContent");
    const title = document.getElementById("gameTitle");

    document.getElementById("gameArea").scrollIntoView({
        behavior: "smooth"
    \});

    if (game === "memory") {
        title.textContent = "🧠 Jogo da Memória";
        startMemory();
    \}

    if (game === "tic") {
        title.textContent = "⭕ Jogo da Velha";
        startTic();
    \}

    if (game === "quiz") {
        title.textContent = "💡 Quiz Empresarial";
        startQuiz();
    \}

    if (game === "guess") {
        title.textContent = "🔢 Adivinhe o Número";
        startGuess();
    \}
\}


/* =================================
   1. JOGO DA MEMÓRIA
================================= */

function startMemory() {

    const area = document.getElementById("gameContent");

    const symbols = [
        "🚀", "🚀", "🎮", "🎮",
        "⭐", "⭐", "🎯", "🎯",
        "💎", "💎", "🔥", "🔥",
        "🏆", "🏆", "🎲", "🎲"
    ];

    symbols.sort(() => Math.random() - 0.5);

    let firstCard = null;
    let secondCard = null;
    let lock = false;
    let matches = 0;

    area.innerHTML = `
        <h3>Encontre os pares iguais!</h3>
        <p id="memoryStatus">Pares encontrados: 0 de 8</p>
        <div class="memory-grid" id="memoryGrid"></div>
        <button class="game-btn" onclick="startMemory()">
            Reiniciar jogo
        </button>
    `;

    const grid = document.getElementById("memoryGrid");

    symbols.forEach(symbol => {

        const card = document.createElement("button");

        card.className = "memory-card";
        card.textContent = "?";

        card.addEventListener("click", () => {

            if (
                lock ||
                card.disabled ||
                card === firstCard
            ) {
                return;
            \}

            card.textContent = symbol;

            if (!firstCard) {
                firstCard = card;
                return;
            \}

            secondCard = card;
            lock = true;

            if (firstCard.textContent === secondCard.textContent) {

                firstCard.disabled = true;
                secondCard.disabled = true;

                firstCard = null;
                secondCard = null;
                lock = false;

                matches++;

                document.getElementById("memoryStatus")
                    .textContent = `Pares encontrados: \${matches\} de 8`;

                if (matches === 8) {
                    updateScore(20);

                    document.getElementById("memoryStatus")
                        .textContent = "🎉 Parabéns! Você ganhou 20 pontos!";
                \}

            \} else {

                setTimeout(() => {

                    firstCard.textContent = "?";
                    secondCard.textContent = "?";

                    firstCard = null;
                    secondCard = null;
                    lock = false;

                \}, 800);

            \}

        \});

        grid.appendChild(card);

    \});

\}


/* =================================
   2. JOGO DA VELHA
================================= */

function startTic() {

    const area = document.getElementById("gameContent");

    let board = Array(9).fill("");
    let finished = false;

    area.innerHTML = `
        <h3>Você é X. O computador é O.</h3>
        <p id="ticStatus">Sua vez de jogar!</p>
        <div class="tic-grid" id="ticGrid"></div>
        <button class="game-btn" onclick="startTic()">
            Reiniciar partida
        </button>
    `;

    const grid = document.getElementById("ticGrid");

    function checkWinner() {

        const combinations = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];

        for (const combo of combinations) {

            const [a,b,c] = combo;

            if (
                board[a] &&
                board[a] === board[b] &&
                board[a] === board[c]
            ) {
                return board[a];
            \}
        \}

        return null;
    \}

    function finishGame(message, reward) {

        finished = true;

        document.getElementById("ticStatus").textContent = message;

        if (reward > 0) {
            updateScore(reward);
        \}
    \}

    function computerPlay() {

        const empty = board
            .map((value, index) => value === "" ? index : null)
            .filter(index => index !== null);

        if (empty.length === 0 || finished) return;

        const choice = empty[
            Math.floor(Math.random() * empty.length)
        ];

        board[choice] = "O";

        renderBoard();

        const winner = checkWinner();

        if (winner === "O") {
            finishGame("O computador venceu!", 0);
        \} else if (board.every(cell => cell !== "")) {
            finishGame("Empate! Você ganhou 5 pontos.", 5);
        \} else {
            document.getElementById("ticStatus")
                .textContent = "Sua vez de jogar!";
        \}
    \}

    function renderBoard() {

        grid.innerHTML = "";

        board.forEach((value, index) => {

            const cell = document.createElement("button");

            cell.className = "tic-cell";
            cell.textContent = value;

            cell.addEventListener("click", () => {

                if (finished || board[index] !== "") return;

                board[index] = "X";

                renderBoard();

                const winner = checkWinner();

                if (winner === "X") {
                    finishGame("🎉 Você venceu! +15 pontos.", 15);
                    return;
                \}

                if (board.every(cell => cell !== "")) {
                    finishGame("Empate! Você ganhou 5 pontos.", 5);
                    return;
                \}

                document.getElementById("ticStatus")
                    .textContent = "Vez do computador...";

                setTimeout(computerPlay, 400);

            \});

            grid.appendChild(cell);

        \});
    \}

    renderBoard();
\}


/* =================================
   3. QUIZ EMPRESARIAL
================================= */

function startQuiz() {

    const area = document.getElementById("gameContent");

    const questions = [
        {
            question: "O que significa empreendedorismo?",
            answers: [
                "Criar e desenvolver negócios",
                "Somente trabalhar",
                "Comprar produtos",
                "Evitar investimentos"
            ],
            correct: 0
        \},
        {
            question: "Qual é a principal função do marketing?",
            answers: [
                "Apenas vender",
                "Promover produtos e serviços",
                "Contratar funcionários",
                "Controlar estoque"
            ],
            correct: 1
        \},
        {
            question: "O que é atendimento ao cliente?",
            answers: [
                "Ignorar reclamações",
                "Evitar comunicação",
                "Prestar suporte ao consumidor",
                "Aumentar preços"
            ],
            correct: 2
        \},
        {
            question: "O que representa o lucro?",
            answers: [
                "Receitas menos despesas",
                "Somente os custos",
                "Quantidade de funcionários",
                "Valor dos impostos"
            ],
            correct: 0
        \}
    ];

    let current = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {

        answered = false;

        const q = questions[current];

        area.innerHTML = `
            <h3>Pergunta \${current + 1\} de \${questions.length\}</h3>

            <p>\${q.question\}</p>

            <div id="quizAnswers"></div>

            <p id="quizFeedback"></p>
        `;

        const answers = document.getElementById("quizAnswers");

        q.answers.forEach((answer, index) => {

            const button = document.createElement("button");

            button.className = "game-btn quiz-option";
            button.textContent = answer;

            button.onclick = () => {

                if (answered) return;

                answered = true;

                if (index === q.correct) {

                    score++;
                    document.getElementById("quizFeedback")
                        .textContent = "✅ Resposta correta!";

                \} else {

                    document.getElementById("quizFeedback")
                        .textContent = "❌ Resposta incorreta!";

                \}

                answers.querySelectorAll("button").forEach(btn => {
                    btn.disabled = true;
                \});

                const next = document.createElement("button");

                next.className = "game-btn";
                next.textContent = current === questions.length - 1
                    ? "Ver resultado"
                    : "Próxima pergunta";

                next.onclick = () => {

                    current++;

                    if (current < questions.length) {
                        showQuestion();
                    \} else {
                        finishQuiz();
                    \}

                \};

                area.appendChild(next);

            \};

            answers.appendChild(button);

        \});
    \}

    function finishQuiz() {

        const reward = score * 5;

        updateScore(reward);

        area.innerHTML = `
            <h3>🏆 Quiz finalizado!</h3>

            <h2>\${score\} de \${questions.length\} acertos</h2>

            <p>Você conquistou \${reward\} pontos!</p>

            <button class="game-btn" onclick="startQuiz()">
                Jogar novamente
            </button>
        `;
    \}

    showQuestion();
\}


/* =================================
   4. ADIVINHE O NÚMERO
================================= */

function startGuess() {

    const area = document.getElementById("gameContent");

    const secret = Math.floor(Math.random() * 100) + 1;

    let attempts = 7;
    let finished = false;

    area.innerHTML = `
        <h3>Descubra o número secreto!</h3>

        <p>Escolha um número entre 1 e 100.</p>

        <p id="attempts">Tentativas restantes: 7</p>

        <input
            type="number"
            id="guessInput"
            min="1"
            max="100"
            placeholder="Número">

        <button class="game-btn" id="guessButton">
            Verificar
        </button>

        <p id="guessFeedback"></p>
    `;

    const input = document.getElementById("guessInput");
    const button = document.getElementById("guessButton");

    function verifyGuess() {

        if (finished) return;

        const value = Number(input.value);

        if (
            !Number.isInteger(value) ||
            value < 1 ||
            value > 100
        ) {
            document.getElementById("guessFeedback")
                .textContent = "Digite um número entre 1 e 100!";
            return;
        \}

        attempts--;

        document.getElementById("attempts")
            .textContent = `Tentativas restantes: \${attempts\}`;

        if (value === secret) {

            finished = true;

            const reward = attempts >= 5 ? 20 :
                           attempts >= 2 ? 15 : 10;

            updateScore(reward);

            document.getElementById("guessFeedback")
                .textContent = `🎉 Você acertou! +\${reward\} pontos!`;

            button.disabled = true;
            input.disabled = true;

        \} else if (attempts === 0) {

            finished = true;

            document.getElementById("guessFeedback")
                .textContent = `Fim de jogo! O número era \${secret\}.`;

            button.disabled = true;
            input.disabled = true;

        \} else {

            document.getElementById("guessFeedback")
                .textContent = value < secret
                    ? "📈 Tente um número maior!"
                    : "📉 Tente um número menor!";

        \}

        input.value = "";

    \}

    button.addEventListener("click", verifyGuess);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            verifyGuess();
        \}
    \});$0