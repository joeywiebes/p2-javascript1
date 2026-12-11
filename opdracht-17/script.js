let div = document.getElementById("myDiv")

function mouseron() {
    div.style.backgroundColor = "red"
}

function mouseroff() {
    div.style.backgroundColor = "black"
}

setInterval(mousertimer, 2500);

function mousertimer() {
    div.style.backgroundColor = "rosybrown"
}