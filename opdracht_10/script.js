function groet_ochtend() {
    document.getElementById("groetings").textContent = "goedemorgen";
    document.body.style.backgroundColor = "lightyellow"
    document.body.style.color = "black"
}

function groet_middag() {
    document.getElementById("groetings").textContent = "goedemiddag";
    document.body.style.backgroundColor = "orange";
    document.body.style.color = "grey";
}

function groet_avond() {
    document.getElementById("groetings").textContent = "goedemorgen";
    document.body.style.color = "white";
    document.body.style.backgroundColor = "lightblue";
}