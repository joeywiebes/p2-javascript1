function clicky() {
let text = document.getElementById("clicker")

    if (text.textContent == "click me!") {
        document.getElementById("clicker").textContent = "hallo!"
        text.style.color = "blue"
    } else if (text.textContent == "hallo!") {
        document.getElementById("clicker").textContent = "doeg!"
        text.style.color = "red"
    } else {
        document.getElementById("clicker").textContent = "click me!"
        text.style.color = "black"
    }
}