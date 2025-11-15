

import { Questions } from "./question.js";
const app = document.querySelector("#app");
let all = document.getElementById("all")
let startButton = document.querySelector("#start");
const label = document.getElementById("label")

startButton.addEventListener("click",startQuiz
    // startButton.disabled=true
    
)
let trouver=0
let currentQuestion = 0;

function startQuiz() {
    displayQuestion(currentQuestion);
}


//
let pg= 0;
let parent = document.querySelector(".parent")
let child = document.querySelector(".child")
console.log(child);

function displayQuestion(index){
   
    all.innerHTML=""
    const item  = Questions[index];// on recupre l'objet coourant
    const question = item.question;// on recp l'qtion de lobjet courant
    const h3 = document.createElement("h3"); //création d'un h3
    h3.innerText = question;//Ajout de la quetsion courante dans le h3
   all.appendChild(h3);
    const ans = document.createElement('div')
    all.appendChild(ans)

    ans.innerHTML=`
    <div id="radio">
    <label for="answers">${item.answers[0]}</label>
    <input type="radio" name="answers" class="answer" value="${item.answers[0]}">
    </label>
    </div>
    <div id="radio">
    <label for="answers" id="label">${item.answers[1]}</label>
    <input type="radio" name="answers" class="answer" value="${item.answers[1]}">
    </label>
    </div>
    <div id="radio">
    <label for="answers">${item.answers[2]}</label>
    <input type="radio" name="answers" class="answer" value="${item.answers[2]}">
    </label>
    </div>
    `
    startButton.style.display='none'
    const btn = document.createElement('button')
  
    
    
    btn.innerHTML=`Next`
    all.appendChild(btn)
    btn.id="next"
    const next =document.querySelector("#next")
    let radio = document.querySelectorAll(".answer")
    parent.style.display="block"
    
    child.style.width=pg+"%"
    pg+=10
    child.style.padding="3px"
    next.addEventListener("click",()=>{
        nextQuiz(radio,item);
//Detreminer le pourcenge de PGB(100/NtQ)
//REcupérer l'element enfant du pgb
// //Mettre à jr sa largeur ;
// console.log("valeur de l'enfant", child.style.width)

// child.style.width+=10+"%"
})
   
};


// let 
function nextQuiz(radio,item) {
    
    if (currentQuestion<Questions.length-1) {
        currentQuestion++ 
        
        displayQuestion(currentQuestion);
        
        radio.forEach((el)=>{
            if(el.checked){
                
                let radar = el.value
                let crt= item.correct
               if (crt==radar) {
                    let p= document.createElement('p')
                    all.appendChild(p)
                    p.innerHTML="Bravo ! C'etait la bonne reponse" 
                    trouver++
                    
               }else{
                   let p= document.createElement('p')
                   all.appendChild(p)
                   p.innerHTML=`Désoler !!. la bonne reponse étais ${crt}` 
                   
                }
            }
        })
    }else{
        all.innerHTML=""
        let p= document.createElement('h3')
        all.appendChild(p)
        p.innerHTML=`Quiz treminer ! Vous aviez :${trouver} Bonne réponse sur ${Questions.length}`  
        parent.style.display="none"
    }
    
    }

   
    function decrement(secs) {
         const next =document.querySelector("#next")
        let sec = 5
        
    }

