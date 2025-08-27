
//variables

let num1=5
let mun2=8
let result

function suma(x,y){
    return x+y
}

result = suma(num1, num2)
console.log("la suma de num1 + num2 es:", result)

//CALCULADORA
function calcula(){
   const numero1 = parseFloat(document.getElementById("num1").value);
   const numero2 = parseFloat(document.getElementById("num2").value);
   const operacion = document.querySelector("input[name='operaciones']:checked").value;
   let result;

   // console.log (numero1, numero2, operacion)
  console.log (numero1, numero2, operacion);

 switch(operacion){
   case"+":
     result = numero1 + numero2;
   break
   case"-":
     result = numero1 - numero2;
   break
   case"*": 
     result = numero1 * numero2;
   break
   case"/":
     result = numero1 / numero2;
   break
  }
 document.getElementById("resultado").textContent = result;
}
