let budget = 100
let product = 60
let buy =   document.getElementById("buy-text")

document.getElementById("saldo").textContent = budget

function buyItem() {
    
    if (budget >= 60) {
        alert("item bought!")
    budget = budget - product
    } else {
        alert("not enough saldo")
    }

    document.getElementById("saldo").textContent = budget
}

