document.addEventListener("DOMContentLoaded", function() {
        const titulo = document.querySelector("h1");

            if (titulo) {
                    titulo.addEventListener("click", function() {
                                alert("Bem-vindo à minha página!");
                                        });
                                            }

                                                const itens = document.querySelectorAll("li");

                                                    itens.forEach(function(item) {
                                                            item.addEventListener("click", function() {
                                                                        this.style.color = "green";
                                                                                });
                                                                                    });
                                                                                    });
})