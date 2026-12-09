
const busca = document.getElementById("busca");
const medicamentos = document.querySelectorAll(".medicamento");

busca.addEventListener("input", function() {
  const pesquisa = busca.value.toLowerCase();

    medicamentos.forEach(function(item) {
        const nome = item.textContent.toLowerCase();

            if (nome.includes(pesquisa)) {
                  item.style.display = "block";
                      } else {
                            item.style.display = "none";
                                }
                                  });
                                  });

                                  console.log("Medicina Fácil iniciado!");
                                  