import { authenticate \} from "./auth.js";

const loginForm = document.getElementById("loginForm");
const loginCard = document.getElementById("loginCard");
const dashboard = document.getElementById("dashboard");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document
        .getElementById("username").value;

    const accessCode = document
        .getElementById("accessCode").value;

    if (authenticate(username, accessCode)) {
        loginCard.classList.add("hidden");
        dashboard.classList.remove("hidden");

        document.getElementById("userDisplay").textContent =
            username;
    \} else {
        message.textContent =
            "Usuário ou código de acesso incorreto!";
    \}
\});

document.getElementById("logoutButton")
    .addEventListener("click", function() {
        dashboard.classList.add("hidden");
        loginCard.classList.remove("hidden");
        loginForm.reset();
        message.textContent = "";
    \});$0