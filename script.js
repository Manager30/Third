
// queryselector
    // getElement

    // DOM - Document Object Manipulation

    // event listener 

function AppendNumber(n){
    document.getElementById("display").value += n
    // console.log(display);
}
function AppendOperators(z){
    document.getElementById("display").value += z
    console.log(display);
}
function ClearDisplay(c){
    document.getElementById("display").value = ''
    // console.log(display);
}
function DeleteLast() {
    let display = document.getElementById("display").value
    
    let Newdisplay = display.slice(0,-1)
    document.getElementById("display").value = Newdisplay
    console.log(display);
    
}
function CalculateResult(l) {
    let values = document.getElementById("display").value 

    result = eval(values)
    document.getElementById("display").value +=   ` = ${result}`
    console.log(display);
    
}

