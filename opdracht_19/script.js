let favs = ["Gamen", "programmeren", "afspreken"];
let fav = document.getElementById("favs");
let lastFromArray = document.getElementById("lastFromArray");





function show() {

    if (favs.includes("Gamen")&&
        favs.includes("programmeren")&&
        favs.includes("afspreken")&&
        favs.includes("naar Veessen") 
) {
        favs.pop();
        
} else {
    fav.innerHTML = favs.join(", ");
    lastFromArray.innerHTML = favs[favs.length - 1];
}
 fav.innerHTML = favs.join(", ");
}

function add() {
    favs.push("naar Veessen");
    document.getElementById("lijstje").innerHTML = favs.join(", ");
}





document.getElementById("toonfavs").addEventListener("click", show);
document.getElementById("addOne").addEventListener("click", add);