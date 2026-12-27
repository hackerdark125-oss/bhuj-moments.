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

// A little envelope that opens into the question.
const envelope=document.getElementById("openEnvelope");
const overlay=document.getElementById("letterOverlay");
const closeLetter=document.getElementById("closeLetter");
const noButton=document.getElementById("noButton");
const yesButton=document.getElementById("yesButton");
const letterCard=document.querySelector(".letter-card");
const yesMessage=document.getElementById("yesMessage");

function openLoveLetter(){
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeLoveLetter(){
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
envelope.addEventListener("click",openLoveLetter);
closeLetter.addEventListener("click",closeLoveLetter);
overlay.addEventListener("click",(event)=>{
  if(event.target===overlay)closeLoveLetter();
});
document.addEventListener("keydown",(event)=>{
  if(event.key==="Escape"&&overlay.classList.contains("open"))closeLoveLetter();
});

// The "No" button playfully escapes to a new spot on every attempt.
function moveNoButton(){
  const cardRect=letterCard.getBoundingClientRect();
  const buttonRect=noButton.getBoundingClientRect();
  const maxX=Math.max(0,(cardRect.width-buttonRect.width)/2-12);
  const maxY=70;
  const x=(Math.random()*2-1)*maxX;
  const y=(Math.random()*2-1)*maxY;
  noButton.style.transform="translate("+x+"px,"+y+"px) rotate("+(Math.random()*18-9)+"deg)";
}
noButton.addEventListener("click",(event)=>{
  event.preventDefault();
  moveNoButton();
});
noButton.addEventListener("touchstart",moveNoButton,{passive:true});
yesButton.addEventListener("click",()=>{
  letterCard.classList.add("accepted");
  yesMessage.classList.add("show");
  yesMessage.scrollIntoView({behavior:"smooth",block:"nearest"});
});
