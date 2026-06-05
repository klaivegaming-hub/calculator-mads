

document.getElementById("mybutton").onclick = function() {
add = Number(document.getElementById("myinput1").value);
add2 = Number(document.getElementById("myinput2").value);
total = add + add2;
document.getElementById("mylbi").value = total;
console.log(total);

};
document.getElementById("mybutton2").onclick = function(){
num1 = Number(document.getElementById("myinput1").value);
num2 = Number(document.getElementById("myinput2").value);
total = num1 - num2;
document.getElementById("mylbi").value = total;
console.log(total);


}

document.getElementById("mybutton3").onclick = function(){
num1 = Number(document.getElementById("myinput1").value);
num2 = Number(document.getElementById("myinput2").value);
total = num1 * num2;
document.getElementById("mylbi").value = total;
console.log(total);


}

document.getElementById("mybutton4").onclick = function(){
num1 = Number(document.getElementById("myinput1").value);
num2 = Number(document.getElementById("myinput2").value);
total = num1 / num2;
document.getElementById("mylbi").value = total;
console.log(total);


}