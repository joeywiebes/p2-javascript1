let password = document.getElementById("password");
let text = document.getElementById("pass");
let teller = document.getElementById("teller");

function checkPassword() {
 let tekens = password.value.length
 
    if (password.value.length <= 8) {
        text.textContent = "te kort!";
        text.style.color = "red";
    }
    else {
        text.textContent = "goed genoeg!";
        text.style.color = "green";
    }
    teller.textContent = Number(tekens);
}

password.addEventListener("keyup", checkPassword);