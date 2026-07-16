// =====================================
// ClockHub Script.js
// PART 1
// =====================================


// ==========================
// MENU ALMASHTIRISH
// ==========================

const menus = document.querySelectorAll(".menu");
const pages = document.querySelectorAll(".page");


menus.forEach(menu => {

    menu.addEventListener("click", () => {


        // barcha active olib tashlash

        menus.forEach(item => {
            item.classList.remove("active");
        });


        pages.forEach(page => {
            page.classList.remove("active");
        });



        // tanlanganini yoqish

        menu.classList.add("active");


        const target = menu.getAttribute("data-page");


        const selectedPage = document.getElementById(target);


        if(selectedPage){

            selectedPage.classList.add("active");

        }


    });

});





// ==========================
// REAL VAQT
// ==========================


const time = document.getElementById("time");
const date = document.getElementById("date");



function clockUpdate(){


    const now = new Date();



    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();



    h = String(h).padStart(2,"0");
    m = String(m).padStart(2,"0");
    s = String(s).padStart(2,"0");



    if(time){

        time.innerHTML = `${h}:${m}:${s}`;

    }



    const days = [

        "Yakshanba",
        "Dushanba",
        "Seshanba",
        "Chorshanba",
        "Payshanba",
        "Juma",
        "Shanba"

    ];



    const months = [

        "Yanvar",
        "Fevral",
        "Mart",
        "Aprel",
        "May",
        "Iyun",
        "Iyul",
        "Avgust",
        "Sentabr",
        "Oktabr",
        "Noyabr",
        "Dekabr"

    ];



    if(date){

        date.innerHTML = 
        `${days[now.getDay()]}, 
        ${now.getDate()} 
        ${months[now.getMonth()]} 
        ${now.getFullYear()}`;

    }


}



clockUpdate();


setInterval(clockUpdate,1000);





// ==========================
// TEST
// ==========================

console.log("ClockHub ishlamoqda ✅");


// =====================================
// ClockHub Script.js
// PART 2
// Stopwatch + Timer
// =====================================



// ==========================
// SEKUNDOMER
// ==========================


const stopwatchDisplay = document.getElementById("stopwatchDisplay");

const startStopwatch = document.getElementById("startStopwatch");

const pauseStopwatch = document.getElementById("pauseStopwatch");

const resetStopwatch = document.getElementById("resetStopwatch");



let stopwatchTime = 0;

let stopwatchInterval = null;



function formatStopwatch(ms){


    let milliseconds = Math.floor((ms % 1000) / 10);

    let seconds = Math.floor(ms / 1000);

    let minutes = Math.floor(seconds / 60);

    let hours = Math.floor(minutes / 60);



    seconds %= 60;

    minutes %= 60;



    return (

        String(hours).padStart(2,"0")
        + ":" +
        String(minutes).padStart(2,"0")
        + ":" +
        String(seconds).padStart(2,"0")
        + "." +
        String(milliseconds).padStart(2,"0")

    );

}



function updateStopwatch(){

    stopwatchTime += 10;


    if(stopwatchDisplay){

        stopwatchDisplay.innerHTML =
        formatStopwatch(stopwatchTime);

    }

}




if(startStopwatch){

startStopwatch.onclick = function(){


    if(stopwatchInterval === null){


        stopwatchInterval = setInterval(
            updateStopwatch,
            10
        );


    }


};

}





if(pauseStopwatch){

pauseStopwatch.onclick = function(){


    clearInterval(stopwatchInterval);

    stopwatchInterval=null;


};

}





if(resetStopwatch){

resetStopwatch.onclick=function(){


    clearInterval(stopwatchInterval);


    stopwatchInterval=null;


    stopwatchTime=0;


    if(stopwatchDisplay){

        stopwatchDisplay.innerHTML =
        "00:00:00.00";

    }


};

}





// ==========================
// TIMER
// ==========================



const minutesInput =
document.getElementById("minutes");


const startTimer =
document.getElementById("startTimer");


const timerDisplay =
document.getElementById("timerDisplay");



let timerSeconds = 0;

let timerInterval = null;



function showTimer(){


    let min = Math.floor(timerSeconds / 60);

    let sec = timerSeconds % 60;



    if(timerDisplay){

        timerDisplay.innerHTML =

        String(min).padStart(2,"0")
        + ":" +
        String(sec).padStart(2,"0");

    }


}





if(startTimer){

startTimer.onclick=function(){


    if(timerInterval) return;



    let value =
    Number(minutesInput.value);



    if(value <=0){

        alert("Daqiqani kiriting!");

        return;

    }



    timerSeconds = value * 60;



    showTimer();



    timerInterval=setInterval(()=>{


        timerSeconds--;


        showTimer();



        if(timerSeconds <=0){


            clearInterval(timerInterval);


            timerInterval=null;


            alert("Taymer tugadi ⏰");


        }



    },1000);



};

}



console.log("Sekundomer va Taymer tayyor ✅");


function alarmSound(){

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();

    const gainNode = audioContext.createGain();


    oscillator.type = "sine";

    oscillator.frequency.value = 800;


    gainNode.gain.value = 0.3;


    oscillator.connect(gainNode);

    gainNode.connect(audioContext.destination);


    oscillator.start();


    setTimeout(()=>{

        oscillator.stop();

    },3000);

}




alert("Taymer tugadi ⏰");


alarmSound();

alert("Taymer tugadi ⏰");


