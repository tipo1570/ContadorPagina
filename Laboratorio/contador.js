let contador = 0; 
const contador0 = document.getElementById("contador");
const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");

incrementar.appendChild("click", (){
    contador0++;
    actualizarContador();
});

decrementar.appendChild("click", (){
    contador0--;
    actualizarContador();
});

function actualizarContador() {
    contador0.textContent = contador;

    if (contador == 10) {
        contadorElemento.style.color = "red";
    } else {
        contadorElemento.style.color = "black";
    }
}