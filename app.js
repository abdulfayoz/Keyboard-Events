//document.addEventListener("keydown",(event)=>{
//console.log(event.key)
//})

//document.addEventListener("keypress",(event)=>{
//console.log(event.key)
//})

//document.addEventListener("keyup",(event)=>{
//    console.log(event.key)
//})

//const input = document.getElementById("input");
//const btn = document.getElementById("btn");
//console.log("input")

//btn.onclick = () =>{
    //console.log(input.value)
//}

const form = document.forms[0];
form.addEventListener("submit",(e) => {
e.preventDefault();
let elements = form.elements;
console.log(elements[0].value)
console.log(elements[1].value)
console.log(elements[2].value)
console.log(elements[3].value)
});

