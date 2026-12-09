document.addEventListener("DOMContentLoaded", () => {
    // Interatividade no menu de navegação
    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(link => {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            
            // Remove a classe 'active' de todos os links
            navLinks.forEach(item => item.classList.remove("active"));
            
            // Adiciona 'active' apenas no link clicado
            this.classList.add("active");
        });
    });
});
