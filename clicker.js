const textoganho = document.querySelector(".ganhopors")
let batatas = 10000000;
let click =1;
let niveluva = 0;
let ganholuva = [1, 3, 5, 15, 25]
let precoluva =[25, 75, 200, 500, 2000]
let ganhopors = 0

const botao = document.querySelector(".batata")
const contador =document.querySelector(".contador")

botao.addEventListener("click", (evento) => {
batatas+= click
contador.textContent = `${batatas} 🥔 `
console.log(batatas)

const numero = document.createElement("span");

numero.textContent = `+${click} 🥔`;
numero.classList.add("numero-flutuante");

botao.appendChild(numero);

numero.addEventListener("animationend", () => {
    numero.remove();
});
})
const upgrade = document.querySelector(".upgrade")
upgrade.addEventListener("click", (evento) => {

if (batatas >= precoluva[niveluva] &&
    niveluva <=precoluva.length
) {
    console.log("Pode comprar!")
    batatas -=precoluva[niveluva]
    contador.textContent = `${batatas} 🥔 `
    click += ganholuva[niveluva]
    niveluva++
    upgrade.textContent = `upgrade ${precoluva[niveluva]}`
if (niveluva < precoluva.length) {
    upgrade.textContent = `Upgrade ${precoluva[niveluva]}`;
} else {
    upgrade.textContent = "NÍVEL MÁXIMO!";
}



}})
let niveltrator = 0;
let ganhotrator = [1, 10, 50, 200, 500];
let precotrator = [1000, 3000, 10000, 18000, 30000];

const trator = document.querySelector(".upgrade2");

trator.addEventListener("click", (evento) => {

if 
(batatas >=precotrator[niveltrator] &&
niveltrator <= precotrator.length    
)   {
batatas -=precotrator[niveltrator] 
contador.textContent = `${batatas} 🥔 `

ganhopors += ganhotrator[niveltrator]
textoganho.textContent = `Ganho por s (  ${ganhopors} ) `;
niveltrator++
trator.textContent = `upgrade ${precotrator[niveltrator]}`

}
if (niveltrator < precotrator.length) {
    trator.textContent = `Upgrade ${precotrator[niveltrator]}`;
}else {
    trator.textContent = "NÍVEL MÁXIMO!";
}})
setInterval(() => {
batatas+= ganhopors
contador.textContent = `${batatas} 🥔 `
}, 1000);

let nivelpa = 0;
let ganhopa = [20, 50, 100, 300, 600];
let precopa = [5000, 9000, 18000, 35000, 70000];

const pa = document.querySelector(".upgrade3");

pa.addEventListener("click" , (evento) => {

if
(batatas >=precopa[nivelpa] &&
nivelpa <= precopa.length
)   {

batatas -= precopa[nivelpa]
contador.textContent = `${batatas} 🥔 `

click += ganhopa[nivelpa]
nivelpa++
pa.textContent = `upgrade ${precopa[nivelpa]}`;
}

if (nivelpa < precopa.length) {
pa.textContent = `upgrade ${precopa[nivelpa]}`;
} else {
    pa.textContent = "NÍVEL MÁXIMO!";

}})

const colheitadeira = document.querySelector(".upgrade4")
let precocolheitadeira = [50000, 90000, 200000, 400000, 800000]
let ganhocolheitadeira = [100, 250, 600, 1500, 5000]
let nivelcolheitadeira = 0

colheitadeira.addEventListener("click" , (evento) => {



if (
batatas >=precocolheitadeira[nivelcolheitadeira] &&
nivelcolheitadeira < precocolheitadeira.length
) {
batatas -= precocolheitadeira[nivelcolheitadeira]
contador.textContent = `${batatas} 🥔 `

ganhopors += ganhocolheitadeira[nivelcolheitadeira]
textoganho.textContent = `Ganho por s ( ${ganhopors} )`;
nivelcolheitadeira++
colheitadeira.textContent = `upgrade ${precocolheitadeira[nivelcolheitadeira]}`;
}

if (nivelcolheitadeira < precocolheitadeira.length) {
colheitadeira.textContent = `upgrade ${precocolheitadeira[nivelcolheitadeira]}`;
} else {
    colheitadeira.textContent = "NÍVEL MÁXIMO!";

}})


