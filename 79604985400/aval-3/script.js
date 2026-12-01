
document.addEventListener("DOMContentLoaded", function() {

    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {

            links.forEach(function(item) {
                item.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });

});
