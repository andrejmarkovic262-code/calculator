let brojevi = document.querySelectorAll(".brojevi");
let operacije = document.querySelectorAll(".operacije")
let prikaz = document.querySelector('#rez');

let prviBroj = "";
let drugiBroj = "";
let operator = "";
let rezultat = "";

let operacijaKliknuta = false;


brojevi.forEach(broj => {
    broj.addEventListener("click", () =>{
        if(operator === ""){
            prviBroj += broj.textContent;
            prikaz.value = prviBroj;
        }
        else{
            drugiBroj += broj.textContent;
            prikaz.value = drugiBroj;
        }
    })
});

operacije.forEach(operacija =>{
    operacija.addEventListener("click", () =>{
        if(prviBroj === "" || operator !== ""){
            operator = operacija.textContent;
        }
    })
})

function racunanje() {
    let a = Number(prviBroj);
    let b = Number(drugiBroj);

    switch(operator){
        case "+":
            rezultat = a + b;
            break;
        case "-":
            rezultat = a - b;
            break;
        case "*":
            rezultat = a * b;
            break;
        case "/":
            rezultat = b !== 0 ? a / b : "Greska";
            break;
    }

    prikaz.value = rezultat;
}

let jednako = document.querySelector(".zavrsi");

jednako.addEventListener("click", () =>{
    if(prviBroj === "" || drugiBroj === "" || operator === ""){
        return;
    }
    racunanje();
})