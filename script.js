const $=id=>document.getElementById(id);
$("name").textContent=me.name;
document.title=me.name;
document.documentElement.style.setProperty("--accent",me.color);
$("bio-fallback").textContent=me.name[0].toUpperCase();
if(me.pfp){const img=new Image();img.alt=me.name;img.onload=()=>$("pfp").replaceChildren(img);img.src=me.pfp}
if(me.background)document.body.style.background=`linear-gradient(#0009,#0009),url("${me.background}") center/cover fixed`;
for(const [label,icon,url] of me.links){
  const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.ariaLabel=label;a.title=label;
  a.innerHTML=`<i class="fa-brands ${icon}"></i>`;$("links").append(a);
}
const d=document.createElement("button");d.ariaLabel="Copy Discord username";d.innerHTML='<i class="fa-brands fa-discord"></i>';
d.onclick=()=>{const fail=()=>$("msg").textContent="Discord: "+me.discord;
  navigator.clipboard?navigator.clipboard.writeText(me.discord).then(()=>$("msg").textContent="copied "+me.discord,fail):fail()};
$("links").prepend(d);
const song=me.music?new Audio(me.music):null;
if(song){song.loop=true;song.volume=me.volume}
$("enter").onclick=()=>{
  $("enter").remove();
  if(song)song.play().then(()=>$("mute").hidden=false).catch(()=>{});
};
$("mute").onclick=()=>{
  song.muted=!song.muted;
  $("mute").innerHTML=`<i class="fa-solid ${song.muted?"fa-volume-xmark":"fa-volume-high"}"></i>`;
};

const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let i=0,n=0,del=false;
(function type(){
  const s=me.lines[i];
  if(calm){$("type").textContent=s;return}
  n+=del?-1:1;$("type").textContent=s.slice(0,n)+"|";
  let wait=del?40:80;
  if(!del&&n===s.length){del=true;wait=1400}
  else if(del&&n===0){del=false;i=(i+1)%me.lines.length}
  setTimeout(type,wait);
})();

const c=$("bg"),x=c.getContext("2d");
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener("resize",size);
const dots=Array.from({length:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,v:Math.random()*.8+.3}));
(function draw(){
  x.clearRect(0,0,c.width,c.height);x.fillStyle="#d8b4fe99";
  for(const p of dots){if(!calm){p.y+=p.v;if(p.y>c.height){p.y=0;p.x=Math.random()*c.width}}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
  if(!calm)requestAnimationFrame(draw);
})();
if(!calm){
  addEventListener("pointermove",e=>{if(e.pointerType==="mouse")$("card").style.transform=`perspective(800px) rotateY(${(e.clientX/innerWidth-.5)*12}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`});
}
