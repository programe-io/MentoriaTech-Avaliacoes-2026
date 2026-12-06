const button = document.getElementById("likeButton");
const likes = document.getElementById("likes");

let curtidas = 120;
let gostei = false;

button.addEventListener("click", function() {
  gostei = !gostei;

  if (gostei) {
    curtidas++;
    button.textContent = "♥";
    button.style.color = "red";
  } else {
    curtidas--;
    button.textContent = "♡";
    button.style.color = "black";
  }

  likes.textContent = curtidas + " curtidas";
});