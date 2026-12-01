let boxes = document.querySelectorAll(".box")
let input = document.querySelector(".input")
let output = document.querySelector(".output")
let clear = document.querySelector(".number")
boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        const ans = `${input.value}${box.innerText}`;
        input.value = ans;
        output.value = eval(ans);
    })
});
clear.addEventListener("click",() =>{
    input.value="";
    output.value="";
})