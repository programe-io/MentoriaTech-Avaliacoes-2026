
// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
});

// FECHAR MENU AO CLICAR EM UM LINK

const links = document.querySelectorAll(".nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
    });
});

// PESQUISAR ARTIGOS

const searchInput = document.getElementById("searchInput");
const posts = document.querySelectorAll(".post");
const emptyState = document.getElementById("emptyState");

searchInput.addEventListener("input", () => {

    const search = searchInput.value.toLowerCase();
    let found = 0;

    posts.forEach(post => {

        const content = (
            post.innerText + " " + post.dataset.search
        ).toLowerCase();

        if (content.includes(search)) {
            post.style.display = "block";
            found++;
        } else {
            post.style.display = "none";
        }

    });

    emptyState.hidden = found > 0;

});

// FORMULÁRIO

const newsletterForm = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

newsletterForm.addEventListener("submit", (event) => {

    event.preventDefault();

    formMessage.textContent = "Cadastro realizado com sucesso!";

    newsletterForm.reset();

});
