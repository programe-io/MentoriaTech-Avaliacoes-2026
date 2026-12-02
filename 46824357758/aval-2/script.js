document.querySelectorAll(".links a").forEach(link => {
      link.addEventListener("click", function() {
          if (this.getAttribute("href") === "#") {
                alert("Adicione o link dessa rede social!");
                    }
                      });
                      });
})