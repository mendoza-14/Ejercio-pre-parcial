let boton = document.getElementById("boton");
let texto = document.getElementById("texto");

boton.addEventListener("click",tarea);

function tarea(){
    alert("Este es el primer boton");
}

let boton2 = document.getElementById("boton2");
let texto2 = document.getElementById("texto2");

boton2.addEventListener("click",tarea2);
function tarea2() {
    alert("Este es el segundo boton");
}
