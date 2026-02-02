let PnNum = document.getElementById("PnNum");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let loginError = document.getElementById("loginError");
let successError = document.getElementById("successError");
let secondPart = document.getElementById("secondPart");
let fristPart = document.getElementById("fristPart");

loginBtn.addEventListener("click", () => {
    if (PnNum.value == "017" && pin.value == "1234") {
        secondPart.style.display = "block"
        fristPart.style.display = "none"

    }
    else if (PnNum.value == "" || pin.value == "") {
        loginError.style.display = "block"
        loginError.style.display = "flex"
    }
    else {
        loginError.style.display = "block"
        loginError.style.display = "flex"
    }

});