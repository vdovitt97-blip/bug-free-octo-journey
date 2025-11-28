// Частина 1
function msgAfter3Sec() {
    setTimeout(function(){
        console.log("Повідомлення через 3 секунди");
    }, 3000);
}

function greetUser(name) {
    setTimeout(function(){
        console.log("Привіт, " + name + "!");
    }, 2000);
}

// Частина 2
function countUp() {
    let i = 1;
    let timer = setInterval(function(){
        console.log(i);
        i++;
        if(i > 10) clearInterval(timer);
    }, 1000);
}

function countDown() {
    let i = 10;
    let timer = setInterval(function(){
        console.log(i);
        i--;
        if(i < 0){
            console.log("Старт!");
            clearInterval(timer);
        }
    }, 1000);
}

// Частина 3
function showDate() {
    let d = new Date();
    console.log(d.getDate() + "." + (d.getMonth()+1) + "." + d.getFullYear());
}

function calcAge(year) {
    let now = new Date();
    return now.getFullYear() - year;
}

function daysToNewYear() {
    let now = new Date();
    let newYear = new Date(now.getFullYear()+1,0,1);
    let diff = newYear - now;
    let days = Math.floor(diff / 1000 / 60 / 60 / 24);
    console.log(days + " днів до Нового року");
}

// Частина 4
function random1to100() {
    return Math.floor(Math.random() * 100) + 1;
}

function dice() {
    return Math.floor(Math.random() * 6) + 1;
}

function maxOfThree(a,b,c) {
    return Math.max(a,b,c);
}

// Частина 5
function countdownToDate(targetDate) {
    let timer = setInterval(function(){
        let now = new Date();
        let diff = targetDate - now;
        if(diff <= 0){
            console.log("Час вийшов!");
            clearInterval(timer);
            return;
        }
        let days = Math.floor(diff/1000/60/60/24);
        let hours = Math.floor((diff/1000/60/60)%24);
        let mins = Math.floor((diff/1000/60)%60);
        let secs = Math.floor((diff/1000)%60);
        console.log("Залишилось: " + days + " днів " + hours + " годин " + mins + " хвилин " + secs + " секунд");
    }, 1000);
}

// Частина 6
function digitalClock() {
    setInterval(function(){
        let now = new Date();
        console.log(now.getHours() + ":" + now.getMinutes() + ":" + now.getSeconds());
    }, 1000);
}

function blinkText(element) {
    setInterval(function(){
        if(element.style.color === "red") element.style.color = "blue";
        else element.style.color = "red";
    }, 500);
}