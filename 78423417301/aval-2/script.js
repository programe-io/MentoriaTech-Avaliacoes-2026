document.addEventListener("DOMContentLoaded", () => {
        const links = document.querySelectorAll(".sumario a");

            links.forEach(link => {
                    link.addEventListener("click", (event) => {
                                const targetId = link.getAttribute("href");
                                            const targetSection = document.querySelector(targetId);

                                                        if (targetSection) {
                                                                        event.preventDefault();
                                                                                        targetSection.scrollIntoView({ behavior: "smooth" });

                                                                                                        targetSection.style.backgroundColor = "#eef4fa";
                                                                                                                        targetSection.style.transition = "background-color 0.4s ease";

                                                                                                                                        setTimeout(() => {
                                                                                                                                                            targetSection.style.backgroundColor = "transparent";
                                                                                                                                                                            }, 1200);
                                                                                                                                                                                        }
                                                                                                                                                                                                });
                                                                                                                                                                                                    });
                                                                                                                                                                                                    });
                                                                                                                                                                                                    
})