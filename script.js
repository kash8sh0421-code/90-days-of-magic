/* ==========================
   90 DAYS OF MAGIC ✨🧿
   FINAL SCRIPT.JS
========================== */

/* PAGES */
const pages = document.querySelectorAll(".page");

/* =====================
   INTRO COUNTDOWN
===================== */

let introCount = 3;

const introTimer = setInterval(() => {

    const counter =
    document.getElementById("countdown");

    if(counter){
        counter.innerText = introCount;
    }

    introCount--;

    if(introCount < 0){

        clearInterval(introTimer);

        document
        .getElementById("intro")
        .classList.remove("active");

        document
        .getElementById("page1")
        .classList.add("active");
    }

},1000);

/* =====================
   PAGE NAVIGATION
===================== */

function nextPage(pageNumber){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    const next =
    document.getElementById(
        "page" + pageNumber
    );

    if(next){
        next.classList.add("active");
    }
}

/* =====================
   QUESTION ANSWER
===================== */

function showAnswer(){

    const answer =
    document.getElementById(
        "answerText"
    );

    if(answer){

        answer.innerHTML =
        "Correct Answer ❤️<br><br>" +
        "3 months ago I found my best friend, my happiness, my peace, my Queen ❤️";

        setTimeout(()=>{
            nextPage(3);
        },2500);
    }
}

/* =====================
   MUSIC
===================== */

const music =
document.getElementById("bgMusic");

let musicPlaying = false;

function toggleMusic(){

    if(!music) return;

    if(!musicPlaying){

        music.play().catch(()=>{});

        musicPlaying = true;

        document
        .getElementById("musicBtn")
        .innerHTML = "🔊";

    }else{

        music.pause();

        musicPlaying = false;

        document
        .getElementById("musicBtn")
        .innerHTML = "🎵";
    }
}

/* =====================
   FLOATING HEARTS
===================== */

const heartContainer =
document.getElementById(
    "heart-container"
);

function createHeart(){

    if(!heartContainer) return;

    const heart =
    document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💜";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (Math.random()*20 + 15)
    + "px";

    heart.style.animationDuration =
    (Math.random()*4 + 5)
    + "s";

    heartContainer.appendChild(
        heart
    );

    setTimeout(()=>{
        heart.remove();
    },9000);
}

setInterval(
    createHeart,
    700
);

/* =====================
   90 DAYS → ∞ COUNTER
===================== */

const counterValues = [

    "90 Days ❤️",
    "2160 Hours ⏳",
    "129600 Minutes ✨",
    "7776000 Seconds ❤️",
    "10 Million 💫",
    "100 Million 🌙",
    "1 Billion ♾️",
    "∞"

];

let counterStarted = false;
let counterIndex = 0;

function startMagicCounter(){

    if(counterStarted) return;

    counterStarted = true;

    const box =
    document.getElementById(
        "magicCounter"
    );

    if(!box) return;

    function updateCounter(){

        if(
            counterIndex <
            counterValues.length
        ){

            box.innerHTML =
            counterValues[
                counterIndex
            ];

            counterIndex++;

            setTimeout(
                updateCounter,
                1200
            );

        }
    }

    updateCounter();
}

/* PAGE 7 WATCHER */

setInterval(()=>{

    const page7 =
    document.getElementById(
        "page7"
    );

    if(
        page7 &&
        page7.classList.contains(
            "active"
        )
    ){
        startMagicCounter();
    }

},500);

/* =====================
   TYPEWRITER
===================== */

function typeWriter(
    elementId,
    text,
    speed = 60
){

    const element =
    document.getElementById(
        elementId
    );

    if(!element) return;

    element.innerHTML = "";

    let i = 0;

    function typing(){

        if(i < text.length){

            element.innerHTML +=
            text.charAt(i);

            i++;

            setTimeout(
                typing,
                speed
            );
        }
    }

    typing();
}

/* =====================
   HEART BURST
===================== */

function burstHearts(){

    if(!heartContainer) return;

    for(
        let i=0;
        i<60;
        i++
    ){

        const heart =
        document.createElement(
            "div"
        );

        heart.className =
        "heart";

        heart.innerHTML = "💜";

        heart.style.left =
        Math.random()*100 +
        "vw";

        heart.style.fontSize =
        (Math.random()*25+15)
        + "px";

        heart.style.animationDuration =
        (Math.random()*2+2)
        + "s";

        heartContainer.appendChild(
            heart
        );

        setTimeout(()=>{
            heart.remove();
        },5000);
    }
}

/* =====================
   FOREVER BUTTON
===================== */

function showForever(){

    const box =
    document.getElementById(
        "promiseBox"
    );

    if(box){
        box.classList.add("show");
    }

    burstHearts();

    typeWriter(
        "typedLove",
        "Forever Starts Here ✨",
        60
    );

    const btn =
    document.getElementById(
        "foreverBtn"
    );

    if(btn){
        btn.disabled = true;
    }
}

/* =====================
   GALLERY TILT
===================== */

document
.querySelectorAll(
".gallery img"
)
.forEach(img=>{

    const rotate =
    Math.random()*10 - 5;

    img.style.transform =
    `rotate(${rotate}deg)`;

});

/* =====================
   READY
===================== */

console.log(
"90 Days of Magic Loaded ❤️"
);