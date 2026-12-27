const input = document.getElementById("inputBox") as HTMLInputElement;


const buttons = document.querySelectorAll("button");

let str:string = "";


for(let i = 0; i < buttons.length ; i++){
    const buttonElement = buttons[i];

    buttonElement.addEventListener("click",(e:MouseEvent) => {

        const target = e.target as HTMLButtonElement;
        const value = target.innerHTML;
        // console.log(value);

        //functioing
        if(value === "AC"){
            str = "";
        }

        else if(value === "DEL"){
            str = str.substring(0,str.length-1);
        }

        else if(value === "="){
            let result = eval(str);
            str = result.toString();
        }
        else{
            str = str + value;
        }
        input.value = str;

        // input.value = str;

    });
}
















































































