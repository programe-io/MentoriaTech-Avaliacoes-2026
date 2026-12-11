function enviarAvaliacao() {
 let nome = document.getElementById("nome").value;
 let nota = document.getElementById("nota").value;
 let comentario = document.getElementById("comentario").value;

 if (nome === "" || comentario === "") {
 alert("Preencha seu nome e seu comentário!");
 return;
 }

 alert("Obrigado, " + nome + "! Sua avaliação " + nota + " foi enviada!");

 document.getElementById("resultado").innerHTML =
 "<h3>Obrigado, " + nome + "!</h3>" +
 "<p>Nota: " + nota + "</p>" +
 "<p>Comentário: " + comentario + "</p>";

 document.getElementById("nome").value = "";
 document.getElementById("comentario").value = "";
}

Pra funcionar lá, teu HTML tem que ter esses `id`:

<input type="text" id="nome" placeholder="Digite seu nome">
<select id="nota">
 <option>⭐⭐⭐⭐⭐ - Excelente</option>
 <option>⭐⭐⭐⭐ - Boa</option>
 <option>⭐⭐⭐ - Regular</option>
</select>
<textarea id="comentario" placeholder="Conte como foi..."></textarea>
<button onclick="enviarAvaliacao()">Enviar Avaliação</button>
<p id="resultado"></p>