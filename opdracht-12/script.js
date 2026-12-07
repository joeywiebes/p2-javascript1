let budget = 100

let buy =   document.getElementById("buy-text")

document.getElementById("saldo").textContent = budget

function buyItem() {
    let product = Number(prompt("name a price"))
    if (budget >= product) {
        alert("item bought!")
    budget = budget - product
    } else {
        alert("not enough saldo")
    }

    document.getElementById("saldo").textContent = budget
}
