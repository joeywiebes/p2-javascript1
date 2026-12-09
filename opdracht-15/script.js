let redbullcounter = 0

document.getElementById("redbull").textContent = redbullcounter

function easteregg() {
    let reason = prompt("why...")
    if (reason === "i was thirsty") {
        alert("the gods drank your bottle of piss")
        document.getElementById("bottle-easteregg").textContent = "empty bottle"
        document.getElementById("bottle-easteregg").style.color = "aqua"
    } else {
        alert("the gods have taken your bottle of piss. your reason wasnt valid")
        document.getElementById("bottle-easteregg").remove();
        // document.getElementById("bottle-easteregg").style.color = "white"
    }
}

function grabaredbull() {
    redbullcounter+=1;
    document.getElementById("redbull").textContent = redbullcounter;

    if (redbullcounter === 3) {
        alert("effe dimmen energy man")
    } else if (redbullcounter === 5) {
        alert("ga wat water drinken aub")
    } else if (redbullcounter === 25) {
        alert("the gods have decided you are not allowed to drink redbull")
        redbullcounter-=25
        document.getElementById("redbull-button").remove();
        document.getElementById("redbull").textContent = redbullcounter;
    }
}