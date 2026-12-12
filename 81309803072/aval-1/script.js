function mostrarIngredientes() {

document.getElementById("conteudo").inn
erHTML =
     <h3>Ingredientes</h3>
    <ul>
       <li>2 xícaras de farinha</li>
       <li>1 xícara de chocolate em pó</
li>
       <li>1 e 1/2 xícara de açucar</li>
       <li>1 xícara de leite</li>
       <li>2 ovos</li>
       <li>1 colher de fermento</li>
       </ul>;
}

function mostrarPreparo() {
  let n =
document.getElementById("pessoas").ariaValueMax
e;

document.getElementById("resultado").in
nerText = "Para " + n + " pessoas, use
" + (n * 0.5) + " xícara de farinha!";
}

function favoritar() {

document.getElementById("favorito").inn
erText= "Receita favoritada! ❤️";
} 