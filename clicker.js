let batatas = 999999;
let click =1;
let niveluva = 0;
let ganholuva = [2, 5, 10, 25, 50]
let precoluva =[25, 75, 200, 500, 2000]
const botao = document.querySelector(".batata")
const contador =document.querySelector(".contador")

botao.addEventListener("click", (evento) => {
batatas+= click
contador.textContent = `${batatas} 🥔 `
console.log(batatas)

})
const upgrade = document.querySelector(".upgrade")
upgrade.addEventListener("click", (evento) => {

if (batatas >= precoluva[niveluva] &&
    niveluva <=precoluva.length
) {
    console.log("Pode comprar!")
    batatas -=precoluva[niveluva]
    contador.textContent = `${batatas} 🥔 `
    click = ganholuva[niveluva]
    niveluva++
    upgrade.textContent = `upgrade ${precoluva[niveluva]}`
if (niveluva < precoluva.length) {
    upgrade.textContent = `Upgrade ${precoluva[niveluva]}`;
} else {
    upgrade.textContent = "NÍVEL MÁXIMO!";
}



}})
let niveltrator = 0;
let ganhotrator = [1, 5, 20, 50, 200];
let precotrator = [1000, 3000, 10000, 18000, 30000];
let producaotrator = 0
const trator = document.querySelector(".upgrade2");

trator.addEventListener("click", (evento) => {

if 
(batatas >=precotrator[niveltrator] &&
niveltrator <= precotrator.length    
)   {
batatas -=precotrator[niveltrator] 
contador.textContent = `${batatas} 🥔 `
producaotrator = ganhotrator[niveltrator]
niveltrator++
trator.textContent = `upgrade ${precotrator[niveltrator]}`

}
if (niveltrator < precotrator.length) {
    trator.textContent = `Upgrade ${precotrator[niveltrator]}`;
}else {
    trator.textContent = "NÍVEL MÁXIMO!";
}})
setInterval(() => {
batatas+= producaotrator
contador.textContent = `${batatas} 🥔 `
}, 1000);

