// Sistema de Filtragem por Categoria
const filterButtons = document.querySelectorAll('.filter-btn');
const postCards = document.querySelectorAll('.post-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões e adiciona no clicado
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                            button.classList.add('active');

                                    const filterValue = button.getAttribute('data-filter');

                                            postCards.forEach(card => {
                                                        const cardCategory = card.getAttribute('data-category');

                                                                    if (filterValue === 'all' || cardCategory === filterValue) {
                                                                                    card.style.display = 'flex';
                                                                                                } else {
                                                                                                                card.style.display = 'none';
                                                                                                                            }
                                                                                                                                    });
                                                                                                                                        });
                                                                                                                                        });
                                                                                                                                        