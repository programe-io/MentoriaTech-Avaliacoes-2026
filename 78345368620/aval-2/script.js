document.querySelectorAll(".link").forEach(link => {
        link.addEventListener("click", function(event) {
                if (this.getAttribute("href") === "#") {
                            event.preventDefault();
                                        alert("Adicione seu link aqui! 💗");
                                                }
                                                    });
                                                    });
})