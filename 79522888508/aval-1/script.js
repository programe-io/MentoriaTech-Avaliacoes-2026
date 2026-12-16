const linksNav = document.querySelectorAll(".nav-link");
const btnLike = document.getElementById("btn-like");
const contadorLikes = document.getElementById("contador-likes");

let likes = 0;

btnLike.addEventListener("click", () => {
  likes += 1;
    contadorLikes.textContent = likes;
    });

    linksNav.forEach((link) => {
      link.addEventListener("click", () => {
          linksNav.forEach((item) => item.classList.remove("ativo"));
              link.classList.add("ativo");
                });
                });
                