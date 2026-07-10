// ==============================
// Typing Animation
// ==============================

const words = [
    "Data Science Student",
    "Web Developer",
    "Programmer",
    "Python Learner",
    "Problem Solver"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    currentWord = words[wordIndex];

    if(!isDeleting){

        typing.textContent =
        currentWord.substring(0, letterIndex + 1);

        letterIndex++;

        if(letterIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);

            return;
        }

    }

    else{

        typing.textContent =
        currentWord.substring(0, letterIndex - 1);

        letterIndex--;

        if(letterIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex === words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,isDeleting ? 70 : 120);

}

typeEffect();


// ==============================
// Scroll Animation
// ==============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:0.2});


const sections=document.querySelectorAll(".about,.services,.contact,.card");

sections.forEach((section)=>{

section.style.opacity="0";

section.style.transform="translateY(80px)";

section.style.transition="1s";

observer.observe(section);

});


// ==============================
// Button Animation
// ==============================

const btn=document.querySelector(".btn");

btn.addEventListener("click",()=>{

btn.innerHTML="✔ Welcome!";

setTimeout(()=>{

btn.innerHTML="Explore More";

},2000);

});


// ==============================
// Contact Button
// ==============================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});