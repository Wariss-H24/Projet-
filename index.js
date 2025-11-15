// let sespan= document.querySelector(".sespan")
// let h2= document.getElementById("h2")
// let p =document.getElementById("p")
// let fucksc= document.getElementById('fucksc')
// let decrem =document.getElementById("decrem")
// let increm =document.getElementById("incre")
// // let back=document.getElementById
// let array=[
//     {
//        span: "BEST RESULT",
//        title: "Get the best result out of your effort",
//        paragraph:"You are allowed to use this template for any educatinal or commercial purpose. You are not allowed to re-distribute the template ZIP file on any other website.",
//        text : "What'is the best result ?",
//         background: './templatemo_586_scholar/assets/images/banner-item-02.jpg'
//     },
//     {
//        span: "ONLINE LEARNING",
//        title:"Online Learning help you save the time",
//        paragraph:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat distinctio sed error! Dolor, quae corporis.",
//        text :" What's Online Course ?",
//        background: './templatemo_586_scholar/assets/images/banner-item-03.jpg'
//     },
//     {
//         span:"OUR COURSES",
//         title:"Whith Sholar Teachers,Everything Is Easier",
//         paragraph:"Scholar is a free CSS template designed by TemplateMO for online educational websites. This layouts is based on the famous Bootstrap v5.3.0 framework.",
//         text :"What's Scholar",
//         background: './templatemo_586_scholar/assets/images/banner-item-03.jpg'
//     }
// ]

// let index=0
// increm.addEventListener("click",()=>{
//     let item= array[index]
//     let span= item.span
//     let title= item.title
//     let paragraph= item.paragraph
//     let text= item.text
//     let background= item.background
//     index++
//     console.log(span,title,paragraph,text,background);


// })


let homeall = document.querySelectorAll("nav a")
// carousel
let toto =document.querySelector(".toto")
let items = document.querySelectorAll(".carousel-item")
let yafoy =document.querySelector(".yafoy")
let next = document.querySelector(".next")
let prev = document.querySelector('.prev')

let currentIndex = 0
let itemCount = items.length

function sliding(){
    items.forEach(item=>{
         item.style.transition = `transform 0.5s `;
        item.style.transform = `translateX(-${currentIndex * 100}%)`;
    })
}

// Ajout des événements UNE seule fois
next.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % itemCount;
    sliding();
});

prev.addEventListener('click', () => {
    currentIndex --
    if (currentIndex<0) {
        currentIndex =2
    }
    currentIndex = (currentIndex - 1 + itemCount) % itemCount;
    sliding();
});

// Lancement initial
// sliding();
let firstbtn = document.querySelector(".button");
let secdtbtn = document.querySelector(".buton");
let tbtn = document.querySelector(".butto");
let btn = document.querySelector(".buon");

// Ici on cible chaque <p class="shall"> séparément
let shall1 = document.querySelector(".shall1");
let shall2 = document.querySelector(".shall2");
let shall3 = document.querySelector(".shall3");
let shall4 = document.querySelector(".shall4");
//Décreme btn
let decrembtn1 = document.querySelector(".decrembtn1")
let decrembtn2 = document.querySelector(".decrembtn2")
let decrembtn3 = document.querySelector(".decrembtn3")
let decrembtn = document.querySelector(".decrembtn")


//Show
let Showall = document.getElementById("Showall")
let Webdesign = document.getElementById("Webdesign")
let Devlpment= document.getElementById("Devlpment")
let WordPres = document.getElementById("WordPres")
//LES btn
let aboutweb = document.getElementById("aboutweb")
let aboutweb1 = document.getElementById("aboutweb1")
let aboutweb2 = document.getElementById("aboutweb2")
let aboutweb3 = document.getElementById("aboutweb3")
let aboutweb4 = document.getElementById("aboutweb4")
let aboutweb5 = document.getElementById("aboutweb5")

//menu
let affiche=document.querySelector(".affiche")
let menu =document.querySelector(".menu")
let myul =document.querySelector(".ul")

menu.addEventListener("click",()=>{
    menu.style.display="none"
    affiche.style.display="block"
    myul.style.display="block"
})

affiche.addEventListener("click",()=>{
    menu.style.display="block"
    myul.style.display="none"
    affiche.style.display="none"
})



//Afficher les +
firstbtn.addEventListener("click", () => {
    shall1.style.display = "block";
    decrembtn1.style.display = "block"
    firstbtn.style.display = "none";
    
    //  shall2.style.display = "none";
    // decrembtn2.style.display = "none"
});

secdtbtn.addEventListener("click", () => {
    shall2.style.display = "block";
    decrembtn2.style.display = "block"
    secdtbtn.style.display = "none"
});

tbtn.addEventListener("click", () => {
    shall3.style.display = "block";
    decrembtn3.style.display = "block"
    tbtn.style.display = "none"
});

btn.addEventListener("click", () => {
    shall4.style.display = "block";
    decrembtn.style.display = "block"
    btn.style.display = "none"
});

//!AFFIcherf
decrembtn1.addEventListener("click", () => {
    shall1.style.display = "none";
    decrembtn1.style.display = "none"
    firstbtn.style.display = "block"
})
decrembtn2.addEventListener("click", () => {
    shall2.style.display = "none";
    decrembtn2.style.display = "none"
    secdtbtn.style.display = "block"
})
decrembtn3.addEventListener("click", () => {
    shall3.style.display = "none";
    decrembtn3.style.display = "none"
    tbtn.style.display = "block"
})
decrembtn.addEventListener("click", () => {
    shall4.style.display = "none";
    decrembtn.style.display = "none"
    btn.style.display = "block"
})

// AFFIcher les -ll


// Show
Webdesign.addEventListener("click", () => {
   
        aboutweb1.style.display = "none"
        aboutweb3.style.display = "none"
        aboutweb4.style.display = "none"
        aboutweb.style.display = "block"
        aboutweb2.style.display = "block"
        aboutweb5.style.display = "block"
    
})
Devlpment.addEventListener("click", () => {
    aboutweb1.style.display = "block"
    aboutweb3.style.display = "block"
    aboutweb4.style.display = "block"
    aboutweb3.style.transition = `transform 1s `;
    aboutweb4.style.transition = `transform 1s `;
    aboutweb.style.display = "none"
    aboutweb2.style.display = "none"
    aboutweb5.style.display = "none"
    Devlpment.style.transition = `transform 1s `;
})
WordPres.addEventListener("click", () => {
    aboutweb.style.display = "none"
    aboutweb5.style.display = "block"
    aboutweb4.style.display = "block"
    aboutweb1.style.display = "none"
    aboutweb3.style.display = "none"
    aboutweb2.style.display = "block"
})
Showall.addEventListener("click", () => {
    aboutweb.style.display = "block"
    aboutweb5.style.display = "block"
    aboutweb4.style.display = "block"
    aboutweb1.style.display = "block"
    aboutweb3.style.display = "block"
    aboutweb2.style.display = "block"
})

homeall.forEach((el) =>{
 
    el.addEventListener('click',()=>{
         homeall.forEach((e)=>{
            if (e.classList.contains("homeall")) {
                e.classList.remove("homeall")
            }
        })
        el.classList.add("homeall")

    })
})

