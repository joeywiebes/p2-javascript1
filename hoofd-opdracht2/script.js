let money = 1;
let pizza = 0;
let portemenee = document.getElementById("saldo");
let invPizza = document.getElementById("pizza-holder");

portemenee.textContent = money;
invPizza.textContent = pizza;

function start() {
    document.getElementById("div-start").style.display = "none";
}

function obtainPizza() {

    if (money <= 0) {
        alert("your too poor bud")
    } else {
        pizza = pizza + 1
        money--
    }
        portemenee.textContent = money;
        invPizza.textContent = pizza;

    if (pizza === 20) {
        alert("are you hungry or something.")
    } else if (pizza === 30) {
        alert("the bakery is running out of flour")
    } else if (pizza === 40) {
        alert("so what if the pizza runs out?")
    } else if (pizza === 50) {
        alert("alright pal do you want me to give you a win screen?")
    } else if (pizza === 60) {
        alert("im going to give you a win in 5 pizzas")
    } else if (pizza === 65) {
        document.getElementById("div-end").style.display = "flex";
    } else if (pizza === 67) {
        alert("you arent supposed to touch this button")
        document.getElementById("pizza-button").style.display = "none"
    }
}

function restart() {
    document.getElementById("div-end").style.display = "none";
    document.getElementById("div-start").style.display = "flex";

    pizza = 0
    money = 0
    portemenee.textContent = money;
    invPizza.textContent = pizza;
}    

setInterval(earnMoney, 500);

function earnMoney() {
    money = money + 1;
    portemenee.textContent = money;
}

