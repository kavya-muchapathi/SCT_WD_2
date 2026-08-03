let startTime = 0;
let elapsedTime = 0;
let timerInterval;
const display = document.getElementById("display");
const laps = document.getElementById("laps");
function updateTime(){
elapsedTime = Date.now() - startTime;
let milliseconds = elapsedTime % 1000;
let seconds = Math.floor(elapsedTime / 1000) % 60;
let minutes = Math.floor(elapsedTime / (1000 * 60)) % 60;
let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
display.innerHTML =
`${String(hours).padStart(2,'0')} :
${String(minutes).padStart(2,'0')} :
${String(seconds).padStart(2,'0')} :
${String(milliseconds).padStart(3,'0')}`;
}
document.getElementById("start").onclick = function(){
if(!timerInterval){
startTime = Date.now() - elapsedTime;
timerInterval = setInterval(updateTime,10);
}
}
document.getElementById("pause").onclick = function(){
clearInterval(timerInterval);
timerInterval = null;
}
document.getElementById("reset").onclick = function(){
clearInterval(timerInterval);
timerInterval = null;
elapsedTime = 0;
display.innerHTML = "00 : 00 : 00 : 000";
laps.innerHTML = "";
}
document.getElementById("lap").onclick = function(){
if(elapsedTime===0) return;
const li=document.createElement("li");
li.innerHTML="Lap "+(laps.children.length+1)+" : "+display.innerHTML;
laps.prepend(li);
}