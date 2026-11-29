const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

let pos=card.getBoundingClientRect().top;

if(pos<window.innerHeight-120){

card.classList.add("show");

}

});

});

let numero=document.getElementById("numero");

let valor=0;

let intervalo=setInterval(()=>{

valor+=37;

numero.innerHTML=valor.toLocaleString();

if(valor>=10000){

clearInterval(intervalo);

numero.innerHTML="10.000+";

}

},15);

const hero=document.getElementById("hero");

window.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.pageX)/70;

let y=(window.innerHeight/2-e.pageY)/70;

hero.style.backgroundPosition=`${50+x}% ${50+y}%`;

});

const particles=document.getElementById("particles");

for(let i=0;i<150;i++){

let p=document.createElement("span");

p.className="particle";

p.style.left=Math.random()*100+"vw";

p.style.animationDuration=(Math.random()*8+3)+"s";

p.style.animationDelay=Math.random()*5+"s";

particles.appendChild(p);

}