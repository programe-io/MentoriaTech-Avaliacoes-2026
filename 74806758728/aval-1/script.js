const main = document.querySelector("main");
if (main) {
  main.setAttribute("class", "content");
}

const inputN1 = document.querySelector("#n1");
const inputN2 = document.querySelector("#n2");
const btnSomar = document.querySelector("#somar");
const btnLimpar = document.querySelector("#limpar");
const resultado = document.querySelector("#resultado");

btnSomar.addEventListener("click", () => {
  if (inputN1.value === "" || inputN2.value === "") {
    resultado.textContent = "Preencha os dois valores";
    resultado.removeAttribute("data-paridade");
    return;
  }

  const soma = Number(inputN1.value) + Number(inputN2.value);
  resultado.textContent = `Resultado: ${soma}`;

  if (soma % 2 === 0) {
    resultado.setAttribute("data-paridade", "par");
  } else {
    resultado.setAttribute("data-paridade", "impar");
  }
});

btnLimpar.addEventListener("click", () => {
  inputN1.value = "";
  inputN2.value = "";
  resultado.textContent = "";
  resultado.removeAttribute("data-paridade");
});