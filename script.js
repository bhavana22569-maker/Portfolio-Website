// =========================
// Typing Animation
// =========================

const words = [
    "Aspiring Software Developer",
    "Computer Science Graduate",
    "Frontend Developer",
    "Web Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    const current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }else{

        typing.textContent = current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,deleting ? 50 : 120);

}

typeEffect();


// =========================
// Mobile Menu
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.onclick = () =>{

    navLinks.classList.toggle("active");

};


// =========================
// Close Menu After Click
// =========================

document.querySelectorAll(".nav-links a").forEach(link=>{

link.onclick=()=>{

navLinks.classList.remove("active");

}

});


// =========================
// Scroll Reveal
// =========================

const reveals=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

reveals.forEach(section=>{

const top=window.scrollY;

const offset=section.offsetTop-350;

if(top>offset){

section.classList.add("active");

}

});

});

reveals.forEach(section=>{

section.classList.add("reveal");

});


// =========================
// Back To Top
// =========================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// =========================
// Navbar Shadow
// =========================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 5px 25px rgba(0,0,0,.25)";

}else{

header.style.boxShadow="none";

}

});
