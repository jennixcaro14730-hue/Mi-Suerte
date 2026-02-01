const pages = [
"El tiempo cambia cuando no estás. No corre: suspira.",
"Intenté acostumbrarme a la ausencia, pero nunca se aprende.",
"Los recuerdos no alcanzan cuando lo que quiero es tu presencia.",
"Hay días donde tu nombre pesa más que el silencio.",
"No te busco en el pasado. Te quiero aquí.",
"A veces cierro los ojos solo para imaginarte cerca.",
"Tu risa vive en mi cabeza aunque no siempre suene igual.",
"El amor también duele cuando no puede tocarse.",
"No existe distancia pequeña cuando se extraña de verdad.",
"Si el tiempo fuera justo, iría lento contigo.",
"Hay miradas que se quedan incluso cuando no están.",
"Pensarte es inevitable. Quererte también.",
"No te guardo en recuerdos. Te guardo en presente.",
"Hay ausencias que duelen más cuando fueron amor.",
"Si gasté mi suerte, fue el día que te encontré.",
"No me arrepiento. Te elegiría otra vez.",
"Aunque estés cerca, ya empiezo a extrañarte.",
"El amor también es esperar sin rendirse.",
"Quisiera que el mundo entendiera este sentimiento.",
"No hay cura para amar así.",
"Te pienso sin querer, te quiero sin medida.",
"El tiempo entre tú y yo debería detenerse.",
"Hay silencios que dicen más que mil palabras.",
"No busco olvidarte. Busco sentirte.",
"Te quiero aquí, sin condiciones.",
"No en recuerdos ni promesas.",
"Aquí, ahora, imperfectos.",
"Si me quedo sin nada, no culparé a la suerte.",
"La usé toda contigo.",
"Y aun así… lo volvería a hacer."
];

let currentPage = 0;
const pageDiv = document.getElementById("page");
const counter = document.getElementById("counter");

function startBook(){
  document.getElementById("cover").classList.add("hidden");
  document.getElementById("book").classList.remove("hidden");

  const music = document.getElementById("music");
  music.volume = 0.7;
  music.play();

  showPage();
}

function showPage(){
  pageDiv.textContent = pages[currentPage];
  counter.textContent = `Página ${currentPage + 1} de ${pages.length}`;
}

function nextPage(){
  if(currentPage < pages.length - 1){
    currentPage++;
    showPage();
  }
}

function prevPage(){
  if(currentPage > 0){
    currentPage--;
    showPage();
  }
}

/* corazones */
const hearts = document.querySelector(".hearts");
setInterval(()=>{
  const h=document.createElement("span");
  h.innerHTML="💗";
  h.style.left=Math.random()*100+"vw";
  h.style.animationDuration=(6+Math.random()*4)+"s";
  hearts.appendChild(h);
  setTimeout(()=>h.remove(),8000);
},600);
