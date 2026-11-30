
document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(".link");

        links.forEach(function (link) {

                link.addEventListener("click", function () {
                            link.style.opacity = "0.8";

                                        setTimeout(function () {
                                                        link.style.opacity = "1";
                                                                    }, 200);
                                                                            });

                                                                                });

                                                                                });
                                                                                