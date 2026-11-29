// Animação ao rolar a página

const cards = document.querySelectorAll(".card");

function revelar(){

cards.forEach(card=>{

const pos = card.getBoundingClientRect().top;

if(pos < window.innerHeight-100){

card.classList.add("mostrar");

}

});

}

window.addEventListener("scroll", revelar);

revelar();



// Partículas (neve)

const fundo = document.getElementById("particulas");

for(let i=0;i<150;i++){

const p = document.createElement("div");

p.className="particula";

p.style.left=Math.random()*100+"vw";

p.style.animationDuration=(Math.random()*5+3)+"s";

p.style.animationDelay=Math.random()*5+"s";

p.style.opacity=Math.random();

p.style.transform=`scale(${Math.random()*2})`;

fundo.appendChild(p);

}



// Mudança automática do título

const frases=[

"Fus Ro Dah!",

"Bem-vindo a Skyrim",

"Dragonborn",

"Explore Tamriel"

];

let i=0;

setInterval(()=>{

document.querySelector("header h1").textContent=frases[i];

i++;

if(i>=frases.length)i=0;

},3000);