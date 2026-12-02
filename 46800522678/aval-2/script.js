document.querySelectorAll(".links a").forEach(link => {
      link.addEventListener("click", () => {
          console.log("Link acessado:", link.textContent);
            });
            });
})