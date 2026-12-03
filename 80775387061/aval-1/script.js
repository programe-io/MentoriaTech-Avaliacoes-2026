
function like(button) {
  const count = button.querySelector("span");
  const liked = button.dataset.liked === "true";

  const total = Number(count.textContent);

  count.textContent = liked ? total - 1 : total + 1;
  button.dataset.liked = String(!liked);
  button.firstChild.textContent = liked ? "♡ Curtir " : "♥ Curtido ";
}

function sendMessage(event) {
  event.preventDefault();

  const message = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  // Demonstração: o envio real exige um serviço de backend.
  console.log("Mensagem preenchida:", message);

  document.getElementById("feedback").textContent =
    "Mensagem preenchida! Configure um serviço de envio para recebê-la.";

  event.target.reset();
}
