let bar = document.getElementById("bar");

let percent = document.getElementById("percent");

let status = document.getElementById("status");

let width = 0;

let loading = setInterval(function(){

width++;

bar.style.width = width + "%";

percent.innerHTML = width + "%";

if(width==20){

status.innerHTML="Loading AI Modules...";

}

if(width==45){

status.innerHTML="Connecting Neural Engine...";

}

if(width==70){

status.innerHTML="Loading Voice System...";

}

if(width==90){

status.innerHTML="Starting JARVIS...";

}

if(width>=100){

clearInterval(loading);

status.innerHTML="WELCOME BACK BOSS";

setTimeout(function(){

document.getElementById("bootScreen").style.display="none";

document.getElementById("assistant").style.display="block";

speak("Welcome back Boss. Systems are online. How may I assist you today?");

},1500);

}

},50);
function speak(text){

let speech=new SpeechSynthesisUtterance();

speech.text=text;

speech.lang="en-US";

speech.rate=1;

speech.pitch=1;

speech.volume=1;

speechSynthesis.speak(speech);

}

const SpeechRecognition=
window.SpeechRecognition||
window.webkitSpeechRecognition;

const recognition=new SpeechRecognition();

recognition.lang="en-US";

recognition.continuous=false;

recognition.interimResults=false;

document.getElementById("talkBtn").onclick=function(){

recognition.start();

};

recognition.onresult=function(event){

let command=event.results[0][0].transcript.toLowerCase();

document.getElementById("chatBox").innerHTML="<b>You:</b> "+command;

if(command.includes("hello")){

reply("Hello Boss.");

}

else if(command.includes("time")){

reply("The time is "+new Date().toLocaleTimeString());

}

else if(command.includes("joke")){

reply("Why don't programmers like nature? Because it has too many bugs.");

}

else{

reply("Sorry Boss. I am still learning.");

}

};

function reply(text){

document.getElementById("chatBox").innerHTML+="<br><br><b>JARVIS:</b> "+text;

speak(text);

}