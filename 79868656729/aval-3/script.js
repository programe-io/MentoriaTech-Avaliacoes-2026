<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>WORLD WAR - BATTLEFIELD</title>
<script src="https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"></script>

<style>
*{box-sizing:border-box}
body{
 margin:0;background:#101713;color:white;
 font-family:Arial,sans-serif;
}
button,input{font:inherit}
button{
 background:#b18a42;color:white;border:0;
 padding:13px 20px;border-radius:5px;
 cursor:pointer;font-weight:bold;
}
button:hover{background:#d0a653}
input{
 padding:12px;background:#202a24;color:white;
 border:1px solid #657064;border-radius:5px;width:100%;
}
.panel{
 background:#1b261f;border:1px solid #526047;
 padding:22px;border-radius:9px;
 width:min(430px,94%);
 margin:20px auto;
}
h1{text-align:center;color:#d5b16b}
h2{color:#d5b16b}
p{color:#c4c9c1}
.hidden{display:none!important}
.menu{text-align:center;padding:15px}
.menu button{margin:5px}
#game{
 width:100%;height:100dvh;display:block;
 background:#344334;touch-action:none;
}
#hud{
 position:fixed;top:10px;left:10px;z-index:5;
 background:#111c;padding:12px;border-radius:7px;
}
#respawn{
 position:fixed;bottom:25px;right:20px;z-index:8;
 background:#398c49;
}
#exit{
 position:fixed;top:10px;right:10px;z-index:8;
}
#controls{
 position:fixed;bottom:15px;left:10px;
 display:grid;grid-template-columns:50px 50px 50px;
 gap:5px;z-index:6;
}
#controls button{padding:13px 5px;background:#222d;}
#fire{
 position:fixed;bottom:35px;right:25px;
 width:85px;height:85px;border-radius:50%;
 background:#a33;z-index:7;
}
#settings input{margin:12px 0}
#status{color:#d5b16b;text-align:center}
</style>
</head>

<body>

<!-- LOGIN -->
<section id="login" class="panel">
<h1>⚔️ WORLD WAR</h1>
<p style="text-align:center">BATTLEFIELD - WW2</p>
<h2>Entrar na conta</h2>
<input id="username" placeholder="Seu nome de jogador">
<input id="password" type="password" placeholder="Sua senha">
<br><br>
<button onclick="login()">ENTRAR / CRIAR CONTA</button>
<p id="loginMsg"></p>
</section>

<!-- MENU -->
<section id="menu" class="panel hidden">
<h1>WORLD WAR</h1>
<p id="welcome" style="text-align:center"></p>
<button onclick="show('rooms')">MULTIPLAYER PVP</button>
<button onclick="startAI()">JOGAR CONTRA IA</button>
<button onclick="show('settings')">⚙️ CONFIGURAÇÕES</button>
<button onclick="logout()">SAIR DA CONTA</button>
</section>

<!-- SALAS -->
<section id="rooms" class="panel hidden">
<h1>SALAS ONLINE</h1>
<button onclick="createRoom()">CRIAR SALA</button>
<br><br>
<input id="roomCode" placeholder="Código da sala">
<br><br>
<button onclick="joinRoom()">ENTRAR NA SALA</button>
<p id="status">Crie uma sala ou digite um código.</p>
<button onclick="show('menu')">VOLTAR</button>
</section>

<!-- CONFIGURAÇÕES -->
<section id="settings" class="panel hidden">
<h1>CONFIGURAÇÕES</h1>
<label>Sensibilidade: <span id="sensVal">5</span></label>
<input id="sensitivity" type="range" min="1" max="10" value="5"
 oninput="sensVal.innerText=this.value">
<br>
<label>Volume: <span id="volVal">50</span>%</label>
<input id="volume" type="range" min="0" max="100" value="50"
 oninput="volVal.innerText=this.value">
<br><br>
<button onclick="saveSettings()">SALVAR</button>
<button onclick="show('menu')">VOLTAR</button>
</section>

<!-- JOGO -->
<canvas id="game" class="hidden"></canvas>

<div id="hud" class="hidden">
<b>WORLD WAR - WW2</b><br>
Jogador: <span id="playerName"></span><br>
Vida: <span id="health">100</span><br>
Pontos: <span id="score">0</span><br>
Modo: <span id="mode">IA</span>
</div>

<button id="exit" class="hidden" onclick="exitGame()">SAIR</button>
<button id="respawn" class="hidden" onclick="respawn()">⟳ REGENERAR</button>

<div id="controls" class="hidden">
<button ontouchstart="keys.up=true" ontouchend="keys.up=false"
 onmousedown="keys.up=true" onmouseup="keys.up=false">▲</button>
<button onclick="shoot()">●</button>
<button ontouchstart="keys.right=true" ontouchend="keys.right=false"
 onmousedown="keys.right=true" onmouseup="keys.right=false">▶️</button>
<button ontouchstart="keys.left=true" ontouchend="keys.left=false"
 onmousedown="keys.left=true" onmouseup="keys.left=false">◀️</button>
<button ontouchstart="keys.down=true" ontouchend="keys.down=false"
 onmousedown="keys.down=true" onmouseup="keys.down=false">▼</button>
</div>

<button id="fire" class="hidden" onclick="shoot()">ATIRAR</button>

<script>
const $ = id => document.getElementById(id);

let playerName="";
let peer=null, connections=[];
let isHost=false, multiplayer=false;
let room="";
let running=false;
let health=100, score=0;
let sensitivity=5, volume=50;
let keys={up:false,down:false,left:false,right:false};
let bots=[], bullets=[], remotes={};
let player={x:0,y:0,angle:0};
let canvas=$("game"),ctx=canvas.getContext("2d");

function show(id){
 ["login","menu","rooms","settings"].forEach(x=>$(x).classList.add("hidden"));
 $(id).classList.remove("hidden");
}

function login(){
 let name=$("username").value.trim();
 let pass=$("password").value;
 if(!name || pass.length<4){
  $("loginMsg").innerText="Digite seu nome e uma senha com pelo menos 4 caracteres.";
  return;
 }
 let users=JSON.parse(localStorage.getItem("wwusers")||"{}");
 if(users[name] && users[name]!==pass){
  $("loginMsg").innerText="Senha incorreta.";
  return;
 }
 users[name]=pass;
 localStorage.setItem("wwusers",JSON.stringify(users));
 playerName=name;
 localStorage.setItem("wwname",name);
 $("welcome").innerText="Bem-vindo, "+name+"!";
 show("menu");
}

function logout(){
 exitGame();
 show("login");
}

function saveSettings(){
 sensitivity=+$("sensitivity").value;
 volume=+$("volume").value;
 localStorage.setItem("wwsettings",JSON.stringify({sensitivity,volume}));
 alert("Configurações salvas!");
}

function loadSettings(){
 let s=JSON.parse(localStorage.getItem("wwsettings")||"null");
 if(s){
  sensitivity=s.sensitivity;
  volume=s.volume;
  $("sensitivity").value=sensitivity;
  $("volume").value=volume;
  $("sensVal").innerText=sensitivity;
  $("volVal").innerText=volume;
 }
}
loadSettings();

function resize(){
 canvas.width=innerWidth;
 canvas.height=innerHeight;
}
addEventListener("resize",resize);

function startGame(mode){
 multiplayer=mode==="PVP";
 health=100;score=0;
 player={x:canvas.width/2,y:canvas.height/2,angle:0};
 bullets=[];
 bots=[];
 for(let i=0;i<5;i++){
  bots.push({
   x:100+Math.random()*(canvas.width-200),
   y:100+Math.random()*(canvas.height-200),
   hp:100,angle:0
  });
 }
 $("login").classList.add("hidden");
 $("menu").classList.add("hidden");
 $("rooms").classList.add("hidden");
 $("settings").classList.add("hidden");
 canvas.classList.remove("hidden");
 ["hud","exit","respawn","controls","fire"].forEach(x=>$(x).classList.remove("hidden"));
 $("playerName").innerText=playerName;
 $("mode").innerText=multiplayer?"PVP":"IA";
 resize();
 running=true;
 requestAnimationFrame(loop);
}

function startAI(){
 multiplayer=false;
 startGame("IA");
}

function createRoom(){
 room="WW"+Math.random().toString(36).substring(2,7).toUpperCase();
 isHost=true;
 peer=new Peer(room);
 $("status").innerText="Criando sala...";
 peer.on("open",id=>{
  room=id;
  $("status").innerText="SALA CRIADA! Código: "+id+" | Compartilhe com seu amigo.";
  $("roomCode").value=id;
 });
 peer.on("connection",conn=>{
  connections.push(conn);
  conn.on("data",data=>{
   if(data.type==="position"){
    remotes[conn.peer]=data.player;
   }
   if(data.type==="shot"){
    broadcast(data);
    checkIncomingShot(data);
   }
  });
  conn.on("close",()=>delete remotes[conn.peer]);
 });
 peer.on("error",e=>$("status").innerText="Erro: "+e.type);
}

function joinRoom(){
 let code=$("roomCode").value.trim().toUpperCase();
 if(!code){$("status").innerText="Digite o código.";return;}
 room=code;
 peer=new Peer();
 $("status").innerText="Conectando...";
 peer.on("open",()=>{
  let conn=peer.connect(room);
  conn.on("open",()=>{
   connections=[conn];
   isHost=false;
   $("status").innerText="Conectado! Entrando no jogo...";
   startGame("PVP");
  });
  conn.on("data",data=>{
   if(data.type==="snapshot")remotes=data.players;
   if(data.type==="shot")checkIncomingShot(data);
  });
  conn.on("error",()=>{$("status").innerText="Falha na conexão.";});
 });
 peer.on("error",e=>$("status").innerText="Erro: "+e.type);
}

function broadcast(data){
 connections.forEach(c=>{if(c.open)c.send(data);});
}

function networkUpdate(){
 if(!multiplayer)return;
 let state={x:player.x,y:player.y,angle:player.angle,name:playerName};
 if(isHost){
  remotes["HOST"] = state;
  broadcast({type:"snapshot",players:remotes});
 }else{
  connections.forEach(c=>{if(c.open)c.send({type:"position",player:state});});
 }
}

function shoot(){
 if(!running || health<=0)return;
 let angle=player.angle;
 let b={x:player.x,y:player.y,angle,owner:playerName};
 bullets.push(b);
 playSound();
 if(multiplayer){
  let msg={type:"shot",x:player.x,y:player.y,angle,owner:playerName};
  if(isHost)broadcast(msg);
  else connections.forEach(c=>{if(c.open)c.send(msg);});
 }
}

function checkIncomingShot(b){
 if(b.owner===playerName)return;
 let dx=player.x-b.x,dy=player.y-b.y;
 let angle=Math.atan2(dy,dx);
 let diff=Math.atan2(Math.sin(angle-b.angle),Math.cos(angle-b.angle));
 if(Math.abs(diff)<0.13 && Math.hypot(dx,dy)<400){
  health-=35;
  $("health").innerText=Math.max(0,health);
  if(health<=0)dead();
 }
}

function playSound(){
 if(volume<=0)return;
 try{
  let ac=new (window.AudioContext||window.webkitAudioContext)();
  let osc=ac.createOscillator(),gain=ac.createGain();
  osc.frequency.value=120;
  gain.gain.value=volume/100*.07;
  osc.connect(gain);gain.connect(ac.destination);
  osc.start();osc.stop(ac.currentTime+.08);
  osc.onended=()=>ac.close();
 }catch(e){}
}

function respawn(){
 health=100;
 player.x=canvas.width/2;
 player.y=canvas.height/2;
 $("health").innerText=health;
}

function dead(){
 health=0;
 $("health").innerText=0;
 $("respawn").innerText="⟳ RENASCER";
}

function exitGame(){
 running=false;
 canvas.classList.add("hidden");
 ["hud","exit","respawn","controls","fire"].forEach(x=>$(x).classList.add("hidden"));
 if(peer){peer.destroy();peer=null;}
 connections=[];
 remotes={};
 show("menu");
}

addEventListener("keydown",e=>{
 if(e.key==="w"||e.key==="ArrowUp")keys.up=true;
 if(e.key==="s"||e.key==="ArrowDown")keys.down=true;
 if(e.key==="a"||e.key==="ArrowLeft")keys.left=true;
 if(e.key==="d"||e.key==="ArrowRight")keys.right=true;
 if(e.code==="Space")shoot();
});
addEventListener("keyup",e=>{
 if(e.key==="w"||e.key==="ArrowUp")keys.up=false;
 if(e.key==="s"||e.key==="ArrowDown")keys.down=false;
 if(e.key==="a"||e.key==="ArrowLeft")keys.left=false;
 if(e.key==="d"||e.key==="ArrowRight")keys.right=false;
});

canvas.addEventListener("mousemove",e=>{
 let r=canvas.getBoundingClientRect();
 player.angle=Math.atan2(e.clientY-player.y,e.clientX-player.x);
});
canvas.addEventListener("click",e=>{
 if(e.target===canvas)shoot();
});

function loop(){
 if(!running)return;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 drawMap();
 updatePlayer();
 updateBots();
 updateBullets();
 drawPlayer(player,"#e1c17c");
 for(let id in remotes){
  if(id!=="HOST" || !isHost)drawPlayer(remotes[id],"#d65b45");
 }
 networkUpdate();
 $("score").innerText=score;
 requestAnimationFrame(loop);
}

function drawMap(){
 ctx.fillStyle="#526248";
 ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle="#64735a";
 ctx.lineWidth=2;
 for(let x=0;x<canvas.width;x+=60){
  for(let y=0;y<canvas.height;y+=60){
   ctx.strokeRect(x,y,60,60);
  }
 }
 // obstáculos decorativos
 ctx.fillStyle="#393e34";
 for(let i=0;i<8;i++){
  let x=(i*173+80)%canvas.width;
  let y=(i*127+60)%canvas.height;
  ctx.fillRect(x,y,35,35);
 }
}

function updatePlayer(){
 if(health<=0)return;
 let speed=3;
 if(keys.up)player.y-=speed;
 if(keys.down)player.y+=speed;
 if(keys.left)player.x-=speed;
 if(keys.right)player.x+=speed;
 player.x=Math.max(15,Math.min(canvas.width-15,player.x));
 player.y=Math.max(15,Math.min(canvas.height-15,player.y));
}

function drawPlayer(p,color){
 if(!p)return;
 ctx.save();
 ctx.translate(p.x,p.y);
 ctx.rotate(p.angle||0);
 ctx.fillStyle=color;
 ctx.fillRect(-13,-11,26,22);
 ctx.fillStyle="#222";
 ctx.fillRect(0,-4,23,8);
 ctx.restore();
}

function updateBots(){
 if(multiplayer)return;
 bots.forEach(b=>{
  if(b.hp<=0)return;
  let dx=player.x-b.x,dy=player.y-b.y;
  let dist=Math.hypot(dx,dy);
  b.angle=Math.atan2(dy,dx);
  if(dist>90){
   b.x+=Math.cos(b.angle)*.8;
   b.y+=Math.sin(b.angle)*.8;
  }
  drawPlayer(b,"#a94c40");
  if(dist<25 && Math.random()<.006 && health>0){
   health-=5;
   $("health").innerText=health;
   if(health<=0)dead();
  }
 });
}

function updateBullets(){
 bullets.forEach((b,i)=>{
  b.x+=Math.cos(b.angle)*9;
  b.y+=Math.sin(b.angle)*9;
  ctx.fillStyle="#f3d58a";
  ctx.beginPath();
  ctx.arc(b.x,b.y,4,0,Math.PI*2);
  ctx.fill();

  if(!multiplayer){
   bots.forEach(bot=>{
    if(bot.hp>0 && Math.hypot(b.x-bot.x,b.y-bot.y)<20){
     bot.hp=0;
     score+=10;
    }
   });
  }
  if(b.x<0||b.y<0||b.x>canvas.width||b.y>canvas.height)b.dead=true;
 });
 bullets=bullets.filter(b=>!b.dead);
}
</script>
</body>
</html>