let circle = document.querySelector(".circle");

let container = document.querySelector('.container')


let call = {
    top:0,
    right:0,
    left:0,
    bottom:0
}
let dimensionCont= {
     largeur: container.clientWidth,
    hauteur: container.clientHeight
}
let dimensionCircle= {
    hauteur : circle.clientWidth,
    largeur : circle.clientHeight
}
document.addEventListener("DOMContentLoaded",function(){
   document.addEventListener("keydown",function(event) {
    if(event.key==='ArrowDown'){
     if (call.top<(dimensionCont.hauteur - dimensionCircle.hauteur)) {
        call.top++
        circle.style.marginTop=call.top + 'px' ;
     }
        
    }else if(event.key==='ArrowUp'){
        if (call.top>0) {
             call.top--
        circle.style.marginTop=call.top + 'px' ;
        }    
    }else if(event.key==='ArrowRight'){
        if (call.left< (dimensionCont.largeur - dimensionCircle.largeur)) {
            call.left++
        circle.style.marginLeft=call.left + 'px' ;
        }

    }else if(event.key==='ArrowLeft'){
        if (call.left>0) {
            call.left--
        circle.style.marginLeft=call.left + 'px' ;
        }
    }
    // console.log(event);
   })
})
