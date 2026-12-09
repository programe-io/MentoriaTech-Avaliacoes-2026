
const busca = document.getElementById("busca");
const times = document.querySelectorAll(".time");

busca.addEventListener("input", function() {
  const pesquisa = busca.value.toLowerCase();

    times.forEach(function(time) {
        const nome = time.textContent.toLowerCase();

            if (nome.includes(pesquisa)) {
                  time.style.display = "block";
                      } else {
                            time.style.display = "none";
                                }
                                  });
                                  });

                                  console.log("Futebol Total iniciado!");
                                  