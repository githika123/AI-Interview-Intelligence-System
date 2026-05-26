let mediaRecorder;
let audioChunks=[];

let totalScore=0;
let answeredQuestions=0;
let positiveCount=0;
let negativeCount=0;
let fillerCount=0;
let answered=false;

// RECORD FUNCTION

async function startRecording(){

try{

const stream =
await navigator.mediaDevices.getUserMedia({
audio:true
});

mediaRecorder =
new MediaRecorder(stream);

audioChunks=[];


mediaRecorder.ondataavailable=(event)=>{

audioChunks.push(event.data);

};


mediaRecorder.start();

alert("Recording Started 🚀");


setTimeout(()=>{

mediaRecorder.stop();

},5000);


mediaRecorder.onstop=async()=>{

const audioBlob=
new Blob(audioChunks,{
type:'audio/wav'
});


// remove old player

let oldAudio=
document.getElementById(
"audioPlayer"
);

if(oldAudio){

oldAudio.remove();

}


// create player

const audioURL=
URL.createObjectURL(audioBlob);

const audio=
new Audio(audioURL);

audio.controls=true;

audio.id="audioPlayer";


let container=
document.getElementById(
"audioContainer"
);

if(container){

container.innerHTML="";

container.appendChild(audio);

}


// send backend

const formData=
new FormData();

formData.append(
"audio",
audioBlob,
"recording.wav"
);


const response=
await fetch("/upload",{
method:"POST",
body:formData
});


const data=
await response.json();
answered=true;
console.log(data);


// scores

totalScore+=data.score;

answeredQuestions++;

if(data.sentiment=="Positive"){
positiveCount++;
}

if(data.sentiment=="Negative"){
negativeCount++;
}

if(data.fillers){
fillerCount+=data.fillers.length;
}


// update UI

document.getElementById(
"resultText"
).innerText=data.text;


document.getElementById(
"sentimentText"
).innerText=data.sentiment;


document.getElementById(
"scoreText"
).innerText=
data.score+"/100";


if(
!data.fillers ||
data.fillers.length===0
){

document.getElementById(
"fillerText"
).innerText="None";

}

else{

document.getElementById(
"fillerText"
).innerText=
data.fillers.join(", ");

}


document.getElementById(
"feedbackText"
).innerText=
data.feedback;


alert(
"Speech Converted Successfully 🚀"
);

};

}

catch(error){

console.log(error);

alert(
"Microphone Permission Denied"
);

}

}


// QUESTIONS

const questions=[

"Tell me about yourself",

"What are your strengths?",

"Why should we hire you?",

"Where do you see yourself in 5 years?"

];


let currentQuestion=0;


function nextQuestion(){
if(!answered){

alert(
"Please answer current question first 😄"
);

return;

}

answered=false;
currentQuestion++;


if(currentQuestion >= questions.length){

let avg=0;

if(answeredQuestions>0){

avg=Math.round(
totalScore/
answeredQuestions
);

}


document.body.innerHTML += `

<div id="celebrate">

<h1>🎉 Interview Completed 🎉</h1>

<h2>Average Score: ${avg}/100</h2>

<p>Positive Responses: ${positiveCount}</p>

<p>Negative Responses: ${negativeCount}</p>

<p>Total Filler Words: ${fillerCount}</p>

</div>

<div class="confetti">
🎉🎈✨🎊🎈✨🎉🎊🎈✨
</div>

`;

return;

}


document.querySelector(
"h2"
).innerText=
"Question "+
(currentQuestion+1);


document.getElementById(
"questionText"
).innerText=
questions[currentQuestion];


let progress=
((currentQuestion+1)
/questions.length)
*100;


document.getElementById(
"progressBar"
).style.width=
progress+"%";


document.getElementById(
"resultText"
).innerText=
"Waiting for speech...";


document.getElementById(
"sentimentText"
).innerText=
"Waiting...";


document.getElementById(
"scoreText"
).innerText=
"0/100";


document.getElementById(
"fillerText"
).innerText=
"None";


document.getElementById(
"feedbackText"
).innerText=
"Waiting...";

}