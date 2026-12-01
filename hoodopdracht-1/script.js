function lightmode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black"
    document.getElementById("title").textContent = "☀️Welcome to the sun!☀️"
}

function darkmode() {
    document.body.style.backgroundColor = "#16001E"
    document.body.style.color = "lightgrey"
    document.getElementById("title").textContent = "🌙Welcome to the void!🌙"
}