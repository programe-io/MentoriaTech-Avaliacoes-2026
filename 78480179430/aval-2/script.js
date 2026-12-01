document.addEventListener("DOMContentLoaded", () => {
        const links = document.querySelectorAll(".link");

            links.forEach((link, index) => {
                    link.style.opacity = "0";
                            link.style.transform = "translateY(15px)";

                                    setTimeout(() => {
                                                link.style.transition = "opacity 0.5s ease, transform 0.5s ease";
                                                            link.style.opacity = "1";
                                                                        link.style.transform = "translateY(0)";
                                                                                }, 200 * (index + 1));
                                                                                    });
                                                                                    });
})