// Smooth scroll para os links do menu
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
            e.preventDefault();
                    
                            // Remove a classe active de todos
                                    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
                                            
                                                    // Adiciona active no clicado
                                                            this.classList.add('active');
                                                                    
                                                                            // Scroll suave
                                                                                    const targetId = this.getAttribute('href');
                                                                                            const targetSection = document.querySelector(targetId);
                                                                                                    
                                                                                                            if (targetSection) {
                                                                                                                        targetSection.scrollIntoView({
                                                                                                                                        behavior: 'smooth',
                                                                                                                                                        block: 'start'
                                                                                                                                                                    });
                                                                                                                                                                            }
                                                                                                                                                                                });
                                                                                                                                                                                });

                                                                                                                                                                                // Formulário de contato (simulação)
                                                                                                                                                                                document.getElementById('form-contato').addEventListener('submit', function(e) {
                                                                                                                                                                                    e.preventDefault();
                                                                                                                                                                                        
                                                                                                                                                                                            const nome = this.querySelector('input[type="text"]').value;
                                                                                                                                                                                                
                                                                                                                                                                                                    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. 🎮`);
                                                                                                                                                                                                        
                                                                                                                                                                                                            this.reset();
                                                                                                                                                                                                            });

                                                                                                                                                                                                            // Destacar menu conforme a seção visível (opcional)
                                                                                                                                                                                                            const sections = document.querySelectorAll('section, header');
                                                                                                                                                                                                            const navLinks = document.querySelectorAll('nav a');

                                                                                                                                                                                                            window.addEventListener('scroll', () => {
                                                                                                                                                                                                                let current = '';
                                                                                                                                                                                                                    
                                                                                                                                                                                                                        sections.forEach(section => {
                                                                                                                                                                                                                                const sectionTop = section.offsetTop;
                                                                                                                                                                                                                                        const sectionHeight = section.clientHeight;
                                                                                                                                                                                                                                                
                                                                                                                                                                                                                                                        if (pageYOffset >= sectionTop - 100) {
                                                                                                                                                                                                                                                                    current = section.getAttribute('id');
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                    
                                                                                                                                                                                                                                                                                        navLinks.forEach(link => {
                                                                                                                                                                                                                                                                                                link.classList.remove('active');
                                                                                                                                                                                                                                                                                                        if (link.getAttribute('href') === `#${current}`) {
                                                                                                                                                                                                                                                                                                                    link.classList.add('active');
                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                });