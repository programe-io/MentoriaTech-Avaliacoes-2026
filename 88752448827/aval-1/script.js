document.addEventListener('DOMContentLoaded', () => {
    // 1. Formulário de Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (email) {
                alert(`Obrigado por se inscrever com o e-mail: ${email}!`);
                emailInput.value = '';
            }
        });
    }

    // 2. Filtro de receitas por categoria (Navbar e Sidebar)
    const categoryLinks = document.querySelectorAll('.nav-links a, .category-list a');
    const postCards = document.querySelectorAll('.post-card');

    categoryLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const text = link.textContent.trim().toLowerCase();

            // Ignora links institucionais
            if (text === 'sobre') return;

            event.preventDefault();

            postCards.forEach((card) => {
                const cardCategory = card.querySelector('.category').textContent.trim().toLowerCase();

                if (text === 'início' || text === 'receitas' || text.includes(cardCategory) || cardCategory.includes(text)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            // Rola suavemente até a seção de receitas
            const receitasSection = document.getElementById('receitas');
            if (receitasSection) {
                receitasSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 3. Rolagem suave para o botão "Explorar Receitas"
    const heroBtn = document.querySelector('.hero .btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', (event) => {
            event.preventDefault();
            const target = document.querySelector(heroBtn.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // 4. Abertura simples de receita ao clicar no título do card
    const postTitles = document.querySelectorAll('.post-title a');
    postTitles.forEach((title) => {
        title.addEventListener('click', (event) => {
            event.preventDefault();
            const recipeName = title.textContent;
            alert(`Abrindo a receita completa: "${recipeName}"`);
        });
    });
});