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
$0