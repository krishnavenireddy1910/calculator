var input = document.querySelector("input")

function fillTheVALUE(a){
input.value = input.value+a
}
function removeAllValue(){
    input.value = " "
}
function del(){
    input.value = input.value.slice(0,input.value.length-1)
}
function equal(){
    input.value=eval(input.value)
}