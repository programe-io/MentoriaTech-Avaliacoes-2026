const livros = [
    {
        id: 1,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        categoria: "Fantasia",
        capa: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
        texto: `O Pequeno Príncipe é uma história sobre amizade, amor e descobertas.

Em um pequeno planeta, vivia um príncipe que cuidava de sua rosa e observava o universo.

Durante suas viagens, ele conheceu diferentes personagens e aprendeu importantes lições sobre a vida, os sentimentos e as relações humanas.

Esta é uma demonstração do modo de leitura da biblioteca.`
    \},
    {
        id: 2,
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        categoria: "Romance",
        capa: "https://covers.openlibrary.org/b/id/10521245-L.jpg",
        texto: `Dom Casmurro é um dos grandes clássicos da literatura brasileira.

A história é narrada por Bentinho, que relembra sua juventude, seu relacionamento com Capitu e as dúvidas que marcaram sua vida.

O romance aborda ciúme, memória e relações humanas.`
    \},
    {
        id: 3,
        titulo: "O Hobbit",
        autor: "J.R.R. Tolkien",
        categoria: "Fantasia",
        capa: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
        texto: `Bilbo Bolseiro era um hobbit que gostava de uma vida tranquila.

Tudo mudou quando recebeu a visita de Gandalf e de um grupo de anões.

A partir daquele encontro, começou uma aventura cheia de desafios, criaturas fantásticas e descobertas.`
    \},
    {
        id: 4,
        titulo: "A Arte da Guerra",
        autor: "Sun Tzu",
        categoria: "Desenvolvimento",
        capa: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
        texto: `A Arte da Guerra é uma obra clássica atribuída a Sun Tzu.

O livro apresenta estratégias sobre planejamento, conhecimento, liderança e tomada de decisões.

Seus ensinamentos são estudados em diferentes áreas até hoje.`
    \},
    {
        id: 5,
        titulo: "Sherlock Holmes",
        autor: "Arthur Conan Doyle",
        categoria: "Mistério",
        capa: "https://covers.openlibrary.org/b/id/10521220-L.jpg",
        texto: `Sherlock Holmes é um famoso detetive conhecido por sua capacidade de observação e raciocínio lógico.

Ao lado do Dr. Watson, ele investiga mistérios e crimes complexos.

Cada caso exige atenção aos detalhes e inteligência para encontrar a verdade.`
    \},
    {
        id: 6,
        titulo: "Código Limpo",
        autor: "Robert C. Martin",
        categoria: "Tecnologia",
        capa: "https://covers.openlibrary.org/b/id/10909258-L.jpg",
        texto: `Código Limpo apresenta princípios importantes para o desenvolvimento de software.

A obra aborda organização, legibilidade, manutenção e boas práticas de programação.

É uma referência para desenvolvedores que desejam escrever códigos melhores.`
    \},
    {
        id: 7,
        titulo: "Orgulho e Preconceito",
        autor: "Jane Austen",
        categoria: "Romance",
        capa: "https://covers.openlibrary.org/b/id/8231991-L.jpg",
        texto: `Orgulho e Preconceito apresenta a história de Elizabeth Bennet e suas relações familiares e amorosas.

A narrativa aborda diferenças sociais, julgamentos, sentimentos e escolhas pessoais.`
    \},
    {
        id: 8,
        titulo: "O Universo",
        autor: "Stephen Hawking",
        categoria: "Tecnologia",
        capa: "https://covers.openlibrary.org/b/id/9259256-L.jpg",
        texto: `O estudo do universo nos permite conhecer melhor a origem e o funcionamento do cosmos.

Astronomia, física e ciência ajudam a compreender planetas, estrelas, galáxias e os grandes mistérios do espaço.`
    \}
];

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
let estante = JSON.parse(localStorage.getItem("estante")) || [];

let categoriaAtual = "Todos";

// Renderizar livros
function renderizarLivros(lista = livros) {
    const container = document.getElementById("listaLivros");

    container.innerHTML = "";

    document.getElementById("mensagemVazia").hidden = lista.length !== 0;

    lista.forEach(livro => {
        const favorito = favoritos.includes(livro.id);
        const adicionado = estante.includes(livro.id);

        container.innerHTML += `
            <div class="book-card">
                <img src="\${livro.capa\}"
                     alt="Capa de \${livro.titulo\}"
                     onerror="this.src='https://placehold.co/300x400?text=Livro'">

                <h3>\${livro.titulo\}</h3>

                <p class="author">\${livro.autor\}</p>

                <p class="book-category">\${livro.categoria\}</p>

                <div class="book-actions">
                    <button class="read-btn"
                        onclick="lerLivro(\${livro.id\})">
                        Ler
                    </button>

                    <button class="favorite-btn \${favorito ? "liked" : ""\}"
                        onclick="favoritar(\${livro.id\})">
                        \${favorito ? "♥" : "♡"\}
                    </button>
                </div>

                <button class="shelf-btn"
                    onclick="adicionarEstante(\${livro.id\})"
                    style="width:100%;padding:10px;margin-top:8px;border-radius:7px;background:#eeeaff;color:#7255dc;font-weight:600">
                    \${adicionado ? "✓ Na minha estante" : "+ Adicionar à estante"\}
                </button>
            </div>
        `;
    \});

    atualizarEstatisticas();
\}

// Pesquisar livros
function pesquisarLivros() {
    const busca = document.getElementById("busca")
        .value.toLowerCase().trim();

    const resultado = livros.filter(livro => {
        const correspondeTexto =
            livro.titulo.toLowerCase().includes(busca) ||
            livro.autor.toLowerCase().includes(busca);

        const correspondeCategoria =
            categoriaAtual === "Todos" ||
            livro.categoria === categoriaAtual;

        return correspondeTexto && correspondeCategoria;
    \});

    renderizarLivros(resultado);
\}

// Filtrar categorias
function filtrarCategoria(categoria, botao) {
    categoriaAtual = categoria;

    document.querySelectorAll(".category").forEach(item => {
        item.classList.remove("active");
    \});

    botao.classList.add("active");

    pesquisarLivros();
\}

// Favoritar livros
function favoritar(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(item => item !== id);
    \} else {
        favoritos.push(id);
    \}

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    renderizarLivros();
    renderizarFavoritos();
\}

// Adicionar à estante
function adicionarEstante(id) {
    if (estante.includes(id)) {
        estante = estante.filter(item => item !== id);
        alert("Livro removido da sua estante!");
    \} else {
        estante.push(id);
        alert("Livro adicionado à sua estante! 📚");
    \}

    localStorage.setItem("estante", JSON.stringify(estante));

    renderizarLivros();
    atualizarEstatisticas();
\}

// Mostrar favoritos
function renderizarFavoritos() {
    const container = document.getElementById("listaFavoritos");

    container.innerHTML = "";

    favoritos.forEach(id => {
        const livro = livros.find(item => item.id === id);

        if (!livro) return;

        container.innerHTML += `
            <div class="book-card">
                <img src="\${livro.capa\}" alt="\${livro.titulo\}">
                <h3>\${livro.titulo\}</h3>
                <p class="author">\${livro.autor\}</p>
                <button class="read-btn"
                    style="width:100%;padding:10px;margin-top:12px;border-radius:7px"
                    onclick="lerLivro(\${livro.id\})">
                    Ler livro
                </button>
            </div>
        `;
    \});
\}

// Abrir livro
function lerLivro(id) {
    const livro = livros.find(item => item.id === id);

    document.getElementById("tituloLeitura").textContent = livro.titulo;
    document.getElementById("autorLeitura").textContent = livro.autor;
    document.getElementById("textoLeitura").textContent = livro.texto;

    document.getElementById("modalLeitura").classList.add("show");
\}

// Fechar leitura
function fecharLeitura() {
    document.getElementById("modalLeitura").classList.remove("show");
\}

// Mostrar estante
function mostrarEstante() {
    const meusLivros = livros.filter(livro => estante.includes(livro.id));

    if (meusLivros.length === 0) {
        alert("Sua estante está vazia! Adicione alguns livros.");
        return;
    \}

    alert(
        "📚 MINHA ESTANTE\\n\\n" +
        meusLivros.map(livro => "• " + livro.titulo).join("\\n")
    );
\}

// Atualizar números
function atualizarEstatisticas() {
    document.getElementById("totalLivros").textContent = livros.length;

    document.getElementById("totalFavoritos").textContent =
        favoritos.length;

    document.getElementById("totalEstante").textContent =
        estante.length;
\}

// Fechar modal clicando fora
document.getElementById("modalLeitura").addEventListener("click", function(event) {
    if (event.target === this) {
        fecharLeitura();
    \}
\});

// Iniciar biblioteca
renderizarLivros();
renderizarFavoritos();
atualizarEstatisticas();$0