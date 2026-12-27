const button=document.getElementById("surprise");const note=document.getElementById("note");button.addEventListener("click",()=>{note.classList.toggle("show");button.textContent=note.classList.contains("show")?"KEEP THIS MOMENT ♡":"ONE LAST LITTLE THING ↗"});
const heartLayer=document.querySelector(".heart-layer");
const heartSymbols=["♡","♥","♡"];
function createFloatingHeart(){
  if(!heartLayer)return;
  const heart=document.createElement("span");
  heart.className="floating-heart";
  heart.textContent=heartSymbols[Math.floor(Math.random()*heartSymbols.length)];
  heart.style.left=(Math.random()*100)+"%";
  heart.style.fontSize=(14+Math.random()*22)+"px";
  heart.style.animationDuration=(7+Math.random()*6)+"s";
  heartLayer.appendChild(heart);
  heart.addEventListener("animationend",()=>heart.remove(),{once:true});
}
setInterval(createFloatingHeart,850);
