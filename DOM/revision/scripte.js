
let container =document.getElementById('container');
let section = document.querySelector('.section')
let ul = document.querySelector('.section>ul')
let li = document.querySelector('.section>ul>li')
let Allli = document.querySelectorAll('.section>ul>li')
let p = document.querySelectorAll('p')
let chek = document.querySelector('span')


//p
p.forEach((element,index)=>{
    element.style.color="white"
    element.style.borderRadius="15px"
    element.style.paddingBlock="15px"
    element.style.paddingInline="15px"
    element.style.color="white";


    if(index===0){
        element.style.backgroundColor="blue"
    }else{
        element.style.backgroundColor="green"
    }
})
//p

// section.classList.remove('active')


//log section
// console.log(container);
container.style.backgroundColor= "gray"
container.style.padding= "5px"
container.style.borderRadius= "10px"


section.style.backgroundColor="#Ef12a"
//function
function salutation(event){
    console.log("event : =>", event);

    console.log("mes salutatioin les plus");
    p[0].classList.toggle('active')
    
}
//fin function
chek.addEventListener("click", salutation)
// chek.removeEventListener("click", salutation)





let bouton = document.querySelector("#monBouton");

bouton.addEventListener("dblclick", () => {
   bouton.style.background = "red";
});
