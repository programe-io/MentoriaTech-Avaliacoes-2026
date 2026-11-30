const menu = document.getElementById("menu-btn");
const nav = document.querySelector(".navbar nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    });


    document.querySelectorAll(".navbar nav a").forEach(link => {

        link.addEventListener("click", () => {
                nav.classList.remove("open");
                    });

                    });


                    const modal = document.getElementById("modal");
                    const title = document.getElementById("modal-title");
                    const text = document.getElementById("modal-text");
                    const close = document.getElementById("close");

                    document.querySelectorAll(".more").forEach(button => {

                        button.addEventListener("click", () => {

                                title.textContent = button.dataset.title;
                                        text.textContent = button.dataset.text;

                                                modal.classList.add("active");

                                                    });

                                                    });


                                                    close.addEventListener("click", () => {
                                                        modal.classList.remove("active");
                                                        });


                                                        modal.addEventListener("click", event => {

                                                            if(event.target === modal){
                                                                    modal.classList.remove("active");
                                                                        }

                                                                        });


                                                                        document.addEventListener("keydown", event => {

                                                                            if(event.key === "Escape"){
                                                                                    modal.classList.remove("active");
                                                                                        }

                                                                                        });