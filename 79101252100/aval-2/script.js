
// ======================================
// CINEMAX - SISTEMA PRINCIPAL
// ======================================

// LISTA DE FILMES E SÉRIES
const movies = [
    {
        id: 1,
        title: "O Último Horizonte",
        category: "Aventura",
        type: "Filme",
        year: 2026,
        rating: "9.2",
        description: "Uma equipe embarca em uma jornada para descobrir os segredos de uma civilização desconhecida.",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600",
        video: ""
    },
    {
        id: 2,
        title: "Cidade Sombria",
        category: "Ação",
        type: "Filme",
        year: 2025,
        rating: "8.8",
        description: "Um investigador precisa enfrentar uma organização misteriosa que controla a cidade.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
        video: ""
    },
    {
        id: 3,
        title: "Missão Espacial",
        category: "Ficção",
        type: "Filme",
        year: 2025,
        rating: "9.0",
        description: "Uma missão espacial revela algo inesperado nas profundezas do universo.",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
        video: ""
    },
    {
        id: 4,
        title: "Risos Sem Fim",
        category: "Comédia",
        type: "Filme",
        year: 2024,
        rating: "7.9",
        description: "Uma sequência de acontecimentos transforma uma viagem comum em uma grande confusão.",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
        video: ""
    },
    {
        id: 5,
        title: "O Reino Perdido",
        category: "Aventura",
        type: "Série",
        year: 2026,
        rating: "8.7",
        description: "Um grupo de exploradores procura um reino esquecido pelo tempo.",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
        video: ""
    },
    {
        id: 6,
        title: "Noite de Medo",
        category: "Terror",
        type: "Filme",
        year: 2025,
        rating: "8.1",
        description: "Uma família encontra acontecimentos inexplicáveis em uma antiga residência.",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600",
        video: ""
    },
    {
        id: 7,
        title: "Além das Estrelas",
        category: "Ficção",
        type: "Série",
        year: 2024,
        rating: "9.1",
        description: "Uma jornada pelo espaço coloca a humanidade diante de grandes descobertas.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
        video: ""
    },
    {
        id: 8,
        title: "O Grande Desafio",
        category: "Drama",
        type: "Filme",
        year: 2025,
        rating: "8.5",
        description: "Uma história de superação, amizade e decisões que mudam vidas.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
        video: ""
    },
    {
        id: 9,
        title: "Operação Secreta",
        category: "Ação",
        type: "Filme",
        year: 2026,
        rating: "8.9",
        description: "Uma equipe especializada precisa cumprir uma missão extremamente importante.",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
        video: ""
    },
    {
        id: 10,
        title: "Caminhos da Vida",
        category: "Drama",
        type: "Série",
        year: 2025,
        rating: "8.4",
        description: "Histórias de pessoas que enfrentam desafios e buscam novos caminhos.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
        video: ""
    }
];

// ELEMENTOS DO HTML
const movieGrid = document.getElementById("movieGrid");
const favoritesGrid = document.getElementById("favoritesGrid");

const searchInput = document.getElementById("searchInput");

const movieModal = document.getElementById("movieModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDescription = document.getElementById("modalDescription");

const videoPlayer = document.getElementById("videoPlayer");
const videoMessage = document.getElementById("videoMessage");

// ESTADO DO SISTEMA
let selectedCategory = "Todos";
let currentMovie = null;

// CARREGAR FAVORITOS
function loadFavorites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("cinemax_favorites")
        );

        return Array.isArray(saved)
            ? saved.filter(id => Number.isInteger(id))
            : [];
    } catch {
        return [];
    }
}

let favorites = loadFavorites();

// SALVAR FAVORITOS
function saveFavorites() {
    localStorage.setItem(
        "cinemax_favorites",
        JSON.stringify(favorites)
    );
}

// VERIFICAR FAVORITO
function isFavorite(id) {
    return favorites.includes(id);
}

// CRIAR CARTÃO DE FILME
function createMovieCard(movie) {
    const favorite = isFavorite(movie.id);

    return `
        <article class="movie-card">

            <div class="movie-poster">
                <img
                    src="${movie.image}"
                    alt="${movie.title}"
                    loading="lazy"
                >

                <span class="movie-type">
                    ${movie.type}
                </span>
            </div>

            <div class="movie-details">

                <h3>${movie.title}</h3>

                <p>
                    ${movie.year} • ${movie.category}
                    • ⭐ ${movie.rating}
                </p>

                <div class="movie-actions">

                    <button
                        data-action="details"
                        data-id="${movie.id}"
                    >
                        Ver detalhes
                    </button>

                    <button
                        class="favorite-btn"
                        data-action="favorite"
                        data-id="${movie.id}"
                        aria-label="Adicionar aos favoritos"
                    >
                        ${favorite ? "❤️" : "♡"}
                    </button>

                </div>
            </div>
        </article>
    `;
}

// EXIBIR CATÁLOGO
function renderMovies() {

    const search = searchInput.value
        .toLowerCase()
        .trim();

    const filteredMovies = movies.filter(movie => {

        const matchesSearch =
            movie.title.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "Todos" ||
            movie.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    movieGrid.innerHTML = filteredMovies
        .map(createMovieCard)
        .join("");

    document.getElementById("movieCount").textContent =
        `${filteredMovies.length} títulos`;

    document.getElementById("emptyMessage").style.display =
        filteredMovies.length ? "none" : "block";
}

// EXIBIR FAVORITOS
function renderFavorites() {

    const favoriteMovies = movies.filter(movie =>
        isFavorite(movie.id)
    );

    favoritesGrid.innerHTML = favoriteMovies
        .map(createMovieCard)
        .join("");

    document.getElementById("favoritesEmpty").style.display =
        favoriteMovies.length ? "none" : "block";
}

// ATUALIZAR SITE
function updateSite() {
    renderMovies();
    renderFavorites();
}

// ADICIONAR OU REMOVER FAVORITO
function toggleFavorite(id) {

    if (isFavorite(id)) {

        favorites = favorites.filter(
            favoriteId => favoriteId !== id
        );

    } else {

        favorites.push(id);

    }

    saveFavorites();
    updateSite();
}

// ABRIR DETALHES
function openMovie(id) {

    const movie = movies.find(item => item.id === id);

    if (!movie) return;

    currentMovie = movie;

    modalImage.src = movie.image;
    modalImage.alt = movie.title;

    modalTitle.textContent = movie.title;

    modalMeta.textContent =
        `${movie.type} • ${movie.year} • ${movie.category} • ⭐ ${movie.rating}`;

    modalDescription.textContent = movie.description;

    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    videoPlayer.hidden = true;

    videoMessage.textContent = "";

    movieModal.classList.add("show");

    document.body.style.overflow = "hidden";
}

// FECHAR MODAL
function closeMovie() {

    movieModal.classList.remove("show");

    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();

    videoPlayer.hidden = true;

    videoMessage.textContent = "";

    document.body.style.overflow = "";
}

// BOTÃO ASSISTIR
function playMovie() {

    if (!currentMovie) return;

    if (!currentMovie.video) {

        videoMessage.textContent =
            "Este título ainda não possui um vídeo cadastrado. Adicione um arquivo autorizado na pasta de vídeos para reproduzi-lo.";

        return;
    }

    videoMessage.textContent = "";

    videoPlayer.src = currentMovie.video;
    videoPlayer.hidden = false;

    videoPlayer.play().catch(() => {
        videoMessage.textContent =
            "Não foi possível iniciar o vídeo. Verifique o arquivo e tente novamente.";
    });
}

// CLIQUES NOS CARTÕES
document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "details") {
        openMovie(id);
    }

    if (button.dataset.action === "favorite") {
        toggleFavorite(id);
    }
});

// PESQUISA
searchInput.addEventListener("input", renderMovies);

// FILTRAR CATEGORIAS
document.querySelectorAll(".category").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        renderMovies();
    });
});

// MENU PARA CELULAR
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("open");
});

navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navbar.classList.remove("open");
    });

});

// BOTÕES DO BANNER
document.getElementById("featuredPlay")
    .addEventListener("click", () => openMovie(1));

document.getElementById("featuredInfo")
    .addEventListener("click", () => openMovie(1));

// BOTÃO DE ASSISTIR DO MODAL
document.getElementById("modalPlay")
    .addEventListener("click", playMovie);

// FECHAR MODAL
document.getElementById("closeModal")
    .addEventListener("click", closeMovie);

// FECHAR CLICANDO FORA
movieModal.addEventListener("click", event => {

    if (event.target === movieModal) {
        closeMovie();
    }

});

// FECHAR COM ESC
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMovie();
        navbar.classList.remove("open");
    }

});

// INICIALIZAR SITE
updateSite();

console.log("CineMax iniciado com sucesso!");
