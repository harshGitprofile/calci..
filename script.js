"use strict";
const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");
let str = "";
for (let i = 0; i < buttons.length; i++) {
    const buttonElement = buttons[i];
    buttonElement.addEventListener("click", (e) => {
        const target = e.target;
        const value = target.innerHTML;
        // console.log(value);
        //functioing
        if (value === "AC") {
            str = "";
        }
        else if (value === "DEL") {
            str = str.substring(0, str.length - 1);
        }
        else if (value === "=") {
            let result = eval(str);
            str = result.toString();
        }
        else {
            str = str + value;
        }
        input.value = str;
        // input.value = str;
    });
}
