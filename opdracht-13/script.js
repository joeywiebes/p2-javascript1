let jaar = 2026
const rqleeftijd = 17
let buy =   document.getElementById("buy-text")
let cas = document.getElementById("casino")


function buyItem() {
    let product = Number(prompt("geef je geboorte datum"))
    let leeftijd = Number(jaar) - Number(product)
    // document.getElementById("buy-text").textContent = leeftijd
    if (leeftijd <= rqleeftijd) {
        cas.textContent = "VERBODEN TOEGANG🛑"
        document.body.style.backgroundColor = "darkred"
    } else {
        cas.textContent = "u mag naarbinnen✅"
        document.body.style.backgroundColor = "lime"
        
    }

}
