// 1. Click: Alerta simple
document.getElementById("tarjeta-click").addEventListener("click", () => {
    alert("¡Has hecho clic en el evento!");
});

// 2. Mouseenter: Cambia el texto al pasar el ratón
const tHover = document.getElementById("tarjeta-hover");
tHover.addEventListener("mouseenter", () => {
    tHover.querySelector("p").innerText = "¡El mouse está encima!";
});
tHover.addEventListener("mouseleave", () => {
    tHover.querySelector("p").innerText = "Pasa el ratón (evento mouseenter)";
});

// 3. Double Click: Cambia el color del borde
document.getElementById("tarjeta-dobleclick").addEventListener("dblclick", function() {
    this.style.borderColor = "red";
    alert("Doble clic detectado.");
});

// 4. Keydown: Detecta teclas en el input
document.getElementById("input-tecla").addEventListener("keydown", (e) => {
    console.log("Presionaste la tecla: " + e.key);
});

// 5. Focus: Cambia el fondo del input
const inputFoco = document.getElementById("input-foco");
inputFoco.addEventListener("focus", () => {
    inputFoco.style.backgroundColor = "#e1f5fe";
});

// 6. Blur: Validación al salir
const inputBlur = document.getElementById("input-blur");
inputBlur.addEventListener("blur", () => {
    if(inputBlur.value === "") {
        console.log("El campo quedó vacío.");
    }
});

// 7. Submit: Captura el envío
document.getElementById("mi-formulario").addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que la página se recargue
    alert("Formulario procesado correctamente.");
});

// 8. Change: Detecta cambios en la selección
document.getElementById("mi-seleccion").addEventListener("change", (e) => {
    alert("Seleccionaste: " + e.target.value);
});