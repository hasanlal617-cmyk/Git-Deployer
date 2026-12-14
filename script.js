const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 500;

let gameStarted=false;
let paused=false;

let playerScore=0;
let cpuScore=0;

let playerHits=0;
let cpuHits=0;

let aiSpeed=0.05;

const particles=[];

const puck={
x:450,
y:250,
r:12,
vx:5,
vy:3
};

const player={
x:150,
y:250,
r:30
};

const cpu={
x:750,
y:250,
r:30
};

document
.getElementById("startBtn")
.onclick=()=>{

aiSpeed=
parseFloat(
document.getElementById("difficulty").value
);

document
.getElementById("startScreen")
.classList.remove("active");

gameStarted=true;
};

document.addEventListener("keydown",e=>{

if(e.code==="Space"){

paused=!paused;

document
.getElementById("pauseOverlay")
.style.display=
paused?"flex":"none";
}
});

canvas.addEventListener("mousemove",e=>{

const rect=
canvas.getBoundingClientRect();

player.x=
(e.clientX-rect.left)*
(canvas.width/rect.width);

player.y=
(e.clientY-rect.top)*
(canvas.height/rect.height);

if(player.x>canvas.width/2-40)
player.x=canvas.width/2-40;
});

canvas.addEventListener("touchmove",e=>{

const t=e.touches[0];

const rect=
canvas.getBoundingClientRect();

player.x=
(t.clientX-rect.left)*
(canvas.width/rect.width);

player.y=
(t.clientY-rect.top)*
(canvas.height/rect.height);
});

function sound(id){
document.getElementById(id).play();
}

function createParticles(x,y,color){

for(let i=0;i<20;i++){

particles.push({
x,
y,
vx:(Math.random()-.5)*8,
vy:(Math.random()-.5)*8,
life:50,
color
});
}
}

function drawParticles(){

for(let i=particles.length-1;i>=0;i--){

let p=particles[i];

p.x+=p.vx;
p.y+=p.vy;
p.life--;

ctx.fillStyle=p.color;

ctx.beginPath();
ctx.arc(p.x,p.y,3,0,6.28);
ctx.fill();

if(p.life<=0)
particles.splice(i,1);
}
}

function collision(a){

let dx=puck.x-a.x;
let dy=puck.y-a.y;

let dist=Math.sqrt(dx*dx+dy*dy);

if(dist<a.r+puck.r){

let angle=Math.atan2(dy,dx);

let power=10;

puck.vx=Math.cos(angle)*power;
puck.vy=Math.sin(angle)*power;

createParticles(
puck.x,
puck.y,
"#00ffff"
);

sound("hitSound");

if(a===player)
playerHits++;
else
cpuHits++;
}
}

function resetPuck(){

puck.x=450;
puck.y=250;

puck.vx=
(Math.random()>.5?6:-6);

puck.vy=
(Math.random()*4)-2;
}

function drawArena(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.strokeStyle="#00d9ff";
ctx.lineWidth=3;

ctx.strokeRect(
0,
0,
canvas.width,
canvas.height
);

ctx.beginPath();

ctx.moveTo(
canvas.width/2,
0
);

ctx.lineTo(
canvas.width/2,
canvas.height
);

ctx.stroke();

ctx.beginPath();

ctx.arc(
canvas.width/2,
canvas.height/2,
70,
0,
Math.PI*2
);

ctx.stroke();
}

function update(){

if(!gameStarted || paused)
return;

puck.x+=puck.vx;
puck.y+=puck.vy;

if(
puck.y<puck.r ||
puck.y>canvas.height-puck.r
){
puck.vy*=-1;
}

cpu.y+=
(puck.y-cpu.y)
*aiSpeed;

cpu.x+=
((puck.x>450?
puck.x:750)-cpu.x)
*aiSpeed;

collision(player);
collision(cpu);

if(puck.x<0){

cpuScore++;

sound("goalSound");

createParticles(
50,
250,
"#ff3366"
);

resetPuck();
}

if(puck.x>900){

playerScore++;

sound("goalSound");

createParticles(
850,
250,
"#00ffff"
);

resetPuck();
}

document.getElementById(
"playerScore"
).innerText=playerScore;

document.getElementById(
"cpuScore"
).innerText=cpuScore;

document.getElementById(
"playerHits"
).innerText=playerHits;

document.getElementById(
"cpuHits"
).innerText=cpuHits;

if(playerScore>=7){

sound("winSound");

document
.getElementById("winnerText")
.innerText=
"🏆 YOU WIN";

document
.getElementById("gameOver")
.classList.add("active");
}

if(cpuScore>=7){

document
.getElementById("winnerText")
.innerText=
"💀 CPU WINS";

document
.getElementById("gameOver")
.classList.add("active");
}
}

function draw(){

drawArena();

ctx.shadowBlur=25;

ctx.fillStyle="#00d9ff";
ctx.shadowColor="#00d9ff";

ctx.beginPath();
ctx.arc(
player.x,
player.y,
player.r,
0,
6.28
);
ctx.fill();

ctx.fillStyle="#ff3366";
ctx.shadowColor="#ff3366";

ctx.beginPath();
ctx.arc(
cpu.x,
cpu.y,
cpu.r,
0,
6.28
);
ctx.fill();

ctx.fillStyle="white";
ctx.shadowColor="cyan";

ctx.beginPath();
ctx.arc(
puck.x,
puck.y,
puck.r,
0,
6.28
);
ctx.fill();

drawParticles();
}

function animate(){

requestAnimationFrame(
animate
);

update();
draw();
}

animate();